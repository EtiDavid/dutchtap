import { describe,expect,it } from "vitest";
import { NOUNS } from "@/data/nouns";
import { EXTRA_NOUNS } from "@/data/nouns-expanded";
import { buildAllCandidates } from "@/lib/game/candidates";
import { PAST_VERBS } from "@/data/simple-past-verbs";
import base from "@/data/dutchnova-1-cards.json";
import extensionA from "@/data/dutchnova-1-expansion-a.json";
import extensionB from "@/data/dutchnova-1-expansion-b.json";
import { cardsFor } from "@/lib/content/cards";
import { variationsFor } from "@/lib/variations/content";
import { createInitialProgress } from "@/lib/mastery/types";
import { applyAnswer } from "@/lib/mastery/repetition";
import { selectNextConcept } from "@/lib/mastery/selection";
import { progressRecordSchema } from "@/lib/validation/progress";

describe("DutchTap content expansion", () => {
  it("adds exactly 86 distinct DutchNova_1 scenarios to reach 250 cards", () => {
    const cards=[...base.cards,...extensionA.cards,...extensionB.cards];
    expect(base.cards).toHaveLength(164);
    expect(extensionA.cards).toHaveLength(44);
    expect(extensionB.cards).toHaveLength(42);
    expect(cards).toHaveLength(250);
    expect(new Set(cards.map(card=>card.id)).size).toBe(250);
    expect(new Set(cards.map(card=>card.text.toLocaleLowerCase("nl-BE"))).size).toBe(250);
    const selectable=cardsFor("nl").filter(card=>card.collection==="dutchnova_1");
    expect(selectable).toHaveLength(250);
    for(const card of cards.slice(164)){
      const extension=extensionA.deepNotes[card.id as keyof typeof extensionA.deepNotes] ??
                      extensionB.deepNotes[card.id as keyof typeof extensionB.deepNotes];
      expect(extension,card.id).toBeDefined();
      expect(extension.examples.length,card.id).toBeGreaterThanOrEqual(2);
      expect(variationsFor(card.id),card.id).toHaveLength(1);
    }
  });
  it("does not duplicate a parent answer in any old or new child variation", () => {
    const cards=[...base.cards,...extensionA.cards,...extensionB.cards];
    const main=new Set(cards.map(c=>c.text.toLocaleLowerCase("nl-BE").replace(/[.,!?;:]/g,"").trim()));
    const seen=new Set<string>();
    for(const card of cards)for(const variation of variationsFor(card.id)){
      const text=variation.text.toLocaleLowerCase("nl-BE").replace(/[.,!?;:]/g,"").trim();
      expect(main.has(text),variation.id).toBe(false);
      expect(seen.has(text),variation.id).toBe(false);
      seen.add(text);
    }
    expect(seen.size).toBe(266);
  });
  it("adds exactly 300 nouns to the shared de/het and deze/dit/die/dat pools", () => {
    expect(EXTRA_NOUNS).toHaveLength(300);
    expect(NOUNS).toHaveLength(558);
    expect(new Set(NOUNS.map(noun=>noun.id)).size).toBe(NOUNS.length);
    const pools=buildAllCandidates(NOUNS);
    expect(pools.article).toHaveLength(558);
    expect(pools.demonstrative).toHaveLength(558);
    for(const word of ["server","datacenter","berging","wachtkamer"]){
      expect(pools.article.some(x=>x.wordId===word)).toBe(true);
      expect(pools.demonstrative.some(x=>x.wordId===word)).toBe(true);
    }
  });
  it("includes useful singular and plural simple past forms and stable mastery records", () => {
    expect(PAST_VERBS.length).toBeGreaterThanOrEqual(60);
    const gaan=PAST_VERBS.find(v=>v.lemma==="gaan")!;
    expect([gaan.present.ik,gaan.past.singular,gaan.past.plural]).toEqual(["ga","ging","gingen"]);
    const zijn=PAST_VERBS.find(v=>v.lemma==="zijn")!;
    expect([zijn.present.ik,zijn.past.singular]).toEqual(["ben","was"]);
    const candidate={conceptKey:"past:gaan:ik",wordId:"gaan",mode:"past-tense" as const};
    const first=createInitialProgress(candidate);
    const after=applyAnswer(first,false,0,"2026-11-29T00:00:00Z",()=>.5);
    expect(progressRecordSchema.safeParse(after).success).toBe(true);
    expect(after.scheduledReturnAtQuestion).not.toBeNull();
    const picked=selectNextConcept({candidates:[candidate],progressByKey:{[candidate.conceptKey]:after},currentQuestionIndex:after.scheduledReturnAtQuestion!,recentConceptKeys:[],random:()=>0.5});
    expect(picked.conceptKey).toBe(candidate.conceptKey);
  });
});
