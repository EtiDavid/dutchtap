import { SESSION_CARDS, type Card } from "@/lib/flashcards/engine";
import audit from "@/data/editorial/audit-corrections.json";
import { inferredCefr } from "./learningTags";
import { meaningFor, scenarioFor } from "@/lib/practice/communication";
import frCards from "@/data/fr/cards.json";
import dutchNova from "@/data/dutchnova-1-cards.json";
import dutchNovaExpansionA from "@/data/dutchnova-1-expansion-a.json";
import dutchNovaExpansionB from "@/data/dutchnova-1-expansion-b.json";
import { DEFAULT_LANG, type Lang } from "@/lib/lang";
import { situationEnFor, situationNlFor } from "@/lib/grammarAnalysis";

/**
 * One sentence card as the learner sees it in a given language. The situation (id, topic, picture, scenario and cue) is shared;
 * the sentence, its English meaning, variation, notes and vocabulary belong to the language. Everything that shows a sentence
 * (Study, Speaking, Quiz, sentence pages, notes, vocabulary, speech) resolves cards here, so none of it hard-codes a language.
 */
export type LCard = {
  collection: "everyday" | "workplace" | "grammar" | "dutchnova_1";
  id: string;
  lang: Lang;
  category: string;
  /** The sentence being learned, in `lang`. */
  text: string;
  english: string;
  scenario: string;
  scenarioNl?: string;
  cue: string;
  variation: string;
  /** The English meaning of the variation (French cards). */
  variationEnglish?: string;
  difficulty: string;
  /** Editorial CEFR estimate: shown as guidance, not a certified assessment. */
  cefr?: "A2" | "B1" | "B2" | "C1";
  region?: "be" | "nl" | "both";
  vocabularyIds: string[];
  image: string;
  imageStatus?: string;
  /** A recording path. Only Dutch cards have recordings; French is spoken by the device voice. */
  audio?: string;
  audioStatus?: string;
  adapted?: boolean;
  /** For a grammar alias: the id of the one original sentence it points at. */
  originCardId?: string;
  /** Where the sentence text came from, for the review table. */
  review?: FrenchReview;
};

export type FrenchReview = {
  status: "ai-reviewed";
  register: "tu" | "vous" | "neutral";
  note?: string;
};

export type FrenchCardRecord = {
  id: string;
  text: string;
  english: string;
  variation: string;
  variationEnglish: string;
  vocabularyIds: string[];
  register?: "tu" | "vous" | "neutral";
  note?: string;
  /** Only when the English meaning or scenario of the shared situation had to differ from the Dutch card. */
  scenario?: string;
  cue?: string;
  difficulty?: string;
};

const novaById = new Map([...dutchNova.cards,...dutchNovaExpansionA.cards,...dutchNovaExpansionB.cards].map((entry) => [entry.id, entry]));
const dutchById = new Map<string, Card>(SESSION_CARDS.map((card) => [card.id, card]));
const frenchById = new Map<string, FrenchCardRecord>(
  (frCards as FrenchCardRecord[]).map((record) => [record.id, record]),
);

function dutchCard(card: Card): LCard {
  const nova = novaById.get(card.id);
  const patches = audit.cards as Record<string,{oldText:string;text:string}>;
  const patch = patches[card.id]; // Grammar aliases retain independent historical models and notes.
  const prompt = (audit.prompts as Record<string,{oldText:string;text:string}>)[card.id];
  const region = (audit.region as Record<string,"be"|"nl"|"both">)[card.id] ?? "both";
  const overrideLevel = (audit.cefr as Record<string,"A2"|"B1"|"B2"|"C1">)[card.id];
  const cefr = overrideLevel ?? inferredCefr(card.collection ?? "everyday",card.category);
  const audioNeedsUpdating = !!patch && patch.text !== card.dutch;
  return {
    id: card.id,
    lang: "nl",
    collection: card.collection ?? "everyday",
    category: card.category,
    text: patch?.text ?? card.dutch,
    english: ["pat-als-44","pat-als-45"].includes(card.id) ? "I temporarily take on extra duties if a colleague is absent." : card.id === "pat-nadat-36" ? "After I became ill, I ate very little."
      : card.id === "work-173" ? "Could you show me the new design?"
      : card.id === "work-62" ? "You pay her the money."
      : card.id === "pat-als-55" ? "I correct a mistake as soon as I make it."
      : nova ? nova.scenarioEn : meaningFor(card.dutch, card.english),
    scenario: card.id === "pat-nadat-36" ? "You ate very little after becoming ill. Say it with nadat." : nova ? nova.scenarioEn : situationEnFor(card.id) ?? scenarioFor(card.dutch, card.scenario),
    // An authored Dutch-first situation wins over an older one that gave the conjunction away.
    scenarioNl: prompt?.text ?? situationNlFor(card.id) ?? card.scenarioNl,
    cue: card.cue === card.scenario ? (situationEnFor(card.id) ?? card.cue) : card.cue,
    variation: card.variation,
    difficulty: card.difficulty ?? "beginner",
    cefr, region,
    vocabularyIds: card.vocabularyIds ?? [],
    image: card.image,
    imageStatus: card.imageStatus,
    audio: audioNeedsUpdating ? undefined : card.audio || undefined,
    audioStatus: audioNeedsUpdating ? "not-generated" : card.audioStatus,
    adapted: card.adapted,
    originCardId: card.originCardId,
  };
}
function frenchCard(shared: Card, record: FrenchCardRecord): LCard {
  return {
    id: shared.id,
    lang: "fr",
    collection: "everyday",
    category: shared.category,
    text: record.text,
    english: record.english,
    scenario: record.scenario ?? shared.scenario,
    cue: record.cue ?? shared.cue,
    variation: record.variation,
    variationEnglish: record.variationEnglish,
    difficulty: record.difficulty ?? shared.difficulty ?? "beginner",
    vocabularyIds: record.vocabularyIds,
    image: shared.image,
    imageStatus: shared.imageStatus,
    review: {
      status: "ai-reviewed",
      register: record.register ?? "neutral",
      note: record.note,
    },
  };
}

const cache: Record<Lang, Map<string, LCard>> = {
  nl: new Map(),
  fr: new Map(),
};
for (const card of SESSION_CARDS) cache.nl.set(card.id, dutchCard(card));
for (const card of SESSION_CARDS) {
  const record = frenchById.get(card.id);
  if (record) cache.fr.set(card.id, frenchCard(card, record));
}

/** A card by id in the chosen language, or undefined when that language has no (reviewed) content for it. */
export const cardFor = (lang: Lang, id: string): LCard | undefined =>
  cache[lang].get(id);
export const hasContent = (lang: Lang, id: string): boolean =>
  cache[lang].has(id);
/** The published pool for a language, in the shared deck order. Cards without content in that language are never offered. */
export const cardsFor = (lang: Lang): LCard[] =>
  SESSION_CARDS.flatMap((card) => {
    const found = cache[lang].get(card.id);
    return found ? [found] : [];
  });
export const sharedCard = (id: string): Card | undefined => dutchById.get(id);
export { DEFAULT_LANG };
