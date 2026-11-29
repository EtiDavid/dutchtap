// Offline transcript export only. No credentials or paid API requests.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) =>
  JSON.parse(fs.readFileSync(path.join(root, "data", name), "utf8"));
const sha = (value) => createHash("sha256").update(value).digest("hex");
export function audioId(text, lang = "nl") {
  return sha(`${lang}\0${text}`).slice(0, 24);
}
export function inventory() {
  const items = new Map();
  function add(text, role, approved = false, existingAudio = "", lang = "nl") {
    if (!text?.trim() || (lang === "nl" && revisedOld.has(text))) return;
    const id = audioId(text, lang),
      old = items.get(id);
    if (old) {
      old.roles = [...new Set([...old.roles, role])];
      old.approved ||= approved;
      old.existingAudio ||= existingAudio;
      return;
    }
    items.set(id, { id, lang, text, roles: [role], approved, existingAudio });
  }
  const corrections = read("editorial/communication-corrections.json");
  const editorial = read("editorial/audit-corrections.json");
  const revisedOld = new Set([
    ...Object.values(editorial.cards).map(x=>x.oldText),
    ...Object.values(editorial.variations).map(x=>x.oldText),
    ...Object.values(editorial.prompts).map(x=>x.oldText),
  ]);
  const latestText = (cardId, text) => editorial.cards[cardId]?.text ?? text;
  for (const file of [
    "flashcards.json",
    "flashcard-additions.json",
    "flashcard-additions-2.json",
    "workplace-cards.json",
  ])
    for (const card of read(file)) {
      add(
        latestText(card.id,card.dutch),
        `card:${card.id}`,
        true,
        editorial.cards[card.id] ? "" : card.audio || "",
      );
      add(editorial.variations[card.id+"~var"]?.text ?? card.variation, `card-example:${card.id}`);
    }
  for (const file of [
    "dutch-communication.json",
    "workplace-communication.json",
  ])
    for (const task of Object.values(read(file))) {
      add(task.scenario, "scenario", false, "", "en");
      for (const answer of task.answers) add(answer.text, "answer");
    }
  for (const [text, patch] of Object.entries(corrections)) {
    add(text, "reviewed-answer", true);
    add(patch.scenario, "reviewed-scenario", true, "", "en");
    for (const answer of patch.answers)
      add(answer.text, "reviewed-alternative", true);
  }
  for (const file of ["grammar-notes.json", "workplace-grammar-notes.json"])
    for (const note of Object.values(read(file)))
      for (const group of ["examples", "originalExamples"])
        for (const example of note[group] || [])
          add(example.dutch, "grammar-example");
  for (const task of read("learning-tasks.json")) {
    add(task.promptNl, `prompt:${task.id}`, true);
    add(task.promptEnglish, `prompt:${task.id}`, true, "", "en");
    for (const answer of task.answers) add(answer, `lesson:${task.id}`, true);
  }
  for (const file of ["vocabulary.json", "workplace-vocabulary.json"])
    for (const word of read(file)) {
      add(
        `${word.article ? word.article + " " : ""}${word.headword}`,
        `word:${word.id}`,
      );
      if (word.plural) add(word.plural, `plural:${word.id}`);
    }
  for (const word of read("learning-vocabulary.json").added)
    add(
      `${word.article ? word.article + " " : ""}${word.headword}`,
      `word:${word.id}`,
      true,
    );
  for (const verb of read("learning-verbs.json")) {
    add(verb.lemma, "verb", true);
    for (const [subject, form] of Object.entries(verb.present))
      add(`${subject} ${form}`, "verb-form", true);
    for (const [subject, form] of [
      ["ik", verb.past.singular],
      ["wij", verb.past.plural],
      ["ik", verb.perfect],
    ])
      add(`${subject} ${form}`, "verb-form", true);
  }
  // Explicit fields from the checked-in game banks; do not evaluate TypeScript.
  const nouns = fs.readFileSync(path.join(root, "data/nouns.ts"), "utf8");
  for (const match of nouns.matchAll(
    /\{ id: "([^"]+)", singular: "([^"]+)", article: "([^"]+)", plural: "([^"]+)"/g,
  )) {
    add(`${match[3]} ${match[2]}`, `game-noun:${match[1]}`, false, `/words/nouns/${match[1]}.mp3`);
    add(match[4], `game-plural:${match[1]}`);
    add(`de ${match[4]}`, `game-plural-with-article:${match[1]}`);
  }
  const adjectives = fs.readFileSync(
    path.join(root, "data/adjectives.ts"),
    "utf8",
  );
  for (const match of adjectives.matchAll(
    /\{ id: "([^"]+)", base: "([^"]+)", eForm: "([^"]+)"/g,
  )) {
    add(match[2], `game-adjective:${match[1]}`, false, `/words/adjectives/${match[1]}.mp3`);
    add(match[3], `game-adjective:${match[1]}`);
  }
  for (const card of read("grammar-pattern-cards.json"))
    add(latestText(card.id,card.dutch), "grammar-card", true);
  // Newly authored DutchNova conversations (including their independently
  // tracked child variations) are first-class audio targets.
  for(const filename of ["dutchnova-1-cards.json","dutchnova-1-expansion-a.json","dutchnova-1-expansion-b.json"]){
    const part=read(filename);
    for(const card of part.cards||[]) add(latestText(card.id,card.text), "dutchnova-card:"+card.id,true);
    for(const [parent,children] of Object.entries(part.variations||{}))
      for(const child of children)add(editorial.variations[child.id]?.text??child.text,"dutchnova-child:"+parent,true);
  }
  for(const children of Object.values(read("dutchnova-1-variations.json")))
    for(const child of children)add(editorial.variations[child.id]?.text??child.text,"dutchnova-child:"+child.parentId,true);
  // Full game noun bank lives in TypeScript. The expansion is a JSON literal
  // typed as TS, so read its exact checked-in values without executing TS.
  const expanded=fs.readFileSync(path.join(root,"data/nouns-expanded.ts"),"utf8");
  const start=expanded.indexOf("= [");
  const end=expanded.lastIndexOf("];");
  if(start<0||end<0)throw Error("Could not inspect expanded noun bank");
  const extraNouns=JSON.parse(expanded.slice(start+2,end+1));
  for(const noun of extraNouns){
    add(noun.article+" "+noun.singular,"game-noun:"+noun.id,true);
    add("de "+noun.plural,"game-plural:"+noun.id,true);
  }
  const pastSource=fs.readFileSync(path.join(root,"data/simple-past-verbs.ts"),"utf8");
  const verbStart=pastSource.indexOf("= [");
  const verbEnd=pastSource.lastIndexOf("];");
  if(verbStart<0||verbEnd<0)throw Error("Could not inspect simple-past bank");
  const pastVerbs=JSON.parse(pastSource.slice(verbStart+2,verbEnd+1));
  for(const v of pastVerbs){
    add(v.lemma,"past-lemma:"+v.lemma,true);
    for(const [subject,form] of Object.entries(v.present))add(subject+" "+form,"past-present:"+v.lemma,true);
    add("ik "+v.past.singular,"past-form:"+v.lemma,true);
    add("hij "+(v.past.hij??v.past.singular),"past-form:"+v.lemma,true);
    add("wij "+v.past.plural,"past-form:"+v.lemma,true);
  }
  for(const [id,prompt] of Object.entries(editorial.prompts))
    add(prompt.text,"corrected-situation:"+id,true);
  // This includes shared Workplace variation-family records which may have
  // been recorded under multiple IDs. Deduplication happens by exact audio hash.
  for(const [id,revision] of Object.entries(editorial.variations))
    add(revision.text,"corrected-variation:"+id,true);
  for (const children of Object.values(read("grammar-variation-families.json")))
    for (const child of children) add(child.text, "grammar-child");
  for (const lesson of Object.values(read("grammar-topic-lessons.json")))
    for (const section of lesson.sections || [])
      for (const example of section.examples || []) add(example.nl, "grammar-lesson");
  for (const note of Object.values(read("workplace-grammar-notes.json")))
    for (const key of ["examples", "originalExamples"])
      for (const example of note[key] || []) add(example.dutch, "workplace-example");
  // The runtime also exposes reviewed same-meaning contrasts as children.
  for (const filename of fs.readdirSync(path.join(root, "data")).filter(
    (name) => /^grammar-.*-analysis\\.json$/.test(name),
  )) {
    for (const record of Object.values(read(filename).cards || {})) {
      const contrast = record.contrast;
      const normalize = (value) => String(value || "").toLocaleLowerCase("en")
        .replace(/[.,!?;:]/g, "").replace(/\\s+/g, " ").trim();
      if (contrast?.dutch && normalize(contrast.english) === normalize(record.meaning))
        add(contrast.dutch, "grammar-runtime-contrast");
    }
  }
  const installed = read("audio-index.json");
  for (const item of items.values()) {
    item.existingAudio = installed.items[item.id]?.path || item.existingAudio;
    // An indexed recording may now live only on Cloudflare R2. Do not mistake a
    // missing local MP3 for an unrecorded sentence (which would spend credits
    // again). scripts/audit-all-learning-audio.mjs validates local or remote
    // inventory separately before the paid batch runner can generate anything.
  }
  return [...items.values()];
}
export function batches(items, size = 50, maxCharacters = 8000) {
  if (!Number.isInteger(size) || size < 1 || size > 100)
    throw new Error("Batch size must be between 1 and 100.");
  const result = [];
  let batch = [],
    characters = 0;
  for (const item of items) {
    if (item.text.length > maxCharacters)
      throw new Error(`Utterance too long: ${item.id}`);
    if (
      batch.length &&
      (batch.length >= size || characters + item.text.length > maxCharacters)
    ) {
      result.push(batch);
      batch = [];
      characters = 0;
    }
    batch.push(item);
    characters += item.text.length;
  }
  if (batch.length) result.push(batch);
  return result;
}
const xml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const args = process.argv.slice(2),
    value = (flag, fallback) => {
      const i = args.indexOf(flag);
      return i < 0 ? fallback : args[i + 1];
    };
  const all = inventory(),
    approvedOnly = !args.includes("--include-unreviewed"),
    language = value("--language", "nl");
  if (!["nl", "en"].includes(language))
    throw new Error(
      "Use --language nl or en; keep voices/languages in separate batches.",
    );
  const selected = all.filter(
    (item) =>
      item.lang === language &&
      (!approvedOnly || item.approved) &&
      !item.existingAudio,
  );
  const grouped = batches(selected, Number(value("--size", "50"))),
    out = path.resolve(value("--out", path.join(root, "audio-export")));
  fs.mkdirSync(out, { recursive: true });
  const manifest = {
    version: 1,
    language,
    approvedOnly,
    pauseSeconds: 3,
    createdAt: new Date().toISOString(),
    inventory: all.length,
    existing: all.filter((x) => x.existingAudio).length,
    unreviewed: all.filter((x) => !x.approved).length,
    batches: grouped.map((items, i) => ({
      id: `${language}-batch-${String(i + 1).padStart(3, "0")}`,
      items,
    })),
  };
  fs.writeFileSync(
    path.join(out, "manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  for (const batch of manifest.batches) {
    fs.writeFileSync(
      path.join(out, `${batch.id}.txt`),
      batch.items.map((x) => x.text).join("\n\n") + "\n",
    );
    fs.writeFileSync(
      path.join(out, `${batch.id}.ssml`),
      "<speak>\n" +
        batch.items.map((x) => xml(x.text)).join('\n<break time="3s" />\n') +
        "\n</speak>\n",
    );
  }
  fs.writeFileSync(
    path.join(out, "README.txt"),
    `Language: ${language}. Use a matching voice (Belgian Dutch for nl, English for en). Speak only the .txt sentences, in exact order. Do not speak IDs or filenames. Blank lines do NOT guarantee three seconds of silence. Use the SSML file ONLY if the selected provider/model explicitly supports its break tag; otherwise produce one clip per manifest item, or insert three-second gaps in an editor. Keep the unchanged manifest with the audio. Inspect the transcript before spending credits. Include-unreviewed exports are drafts, not approved for production. Run import-learning-audio.py without --apply to inspect boundaries first.\n`,
  );
  console.log(
    JSON.stringify(
      {
        directory: out,
        utterances: selected.length,
        batches: grouped.length,
        characters: selected.reduce((n, x) => n + x.text.length, 0),
        approvedOnly,
        unreviewedInventory: manifest.unreviewed,
      },
      null,
      2,
    ),
  );
}
