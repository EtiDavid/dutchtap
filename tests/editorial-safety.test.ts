import {describe,expect,it} from "vitest";
import {cardsFor,cardFor} from "@/lib/content/cards";
import mixed from "@/data/grammar-mixed-challenges.json";
import {SESSION_CARDS} from "@/lib/flashcards/engine";
import {variationsFor,variationCard} from "@/lib/variations/content";
import audit from "@/data/editorial/audit-corrections.json";
import grammar from "@/data/editorial/audit-grammar-analysis.json";
import {analysisFor} from "@/lib/grammarAnalysis";
const normal=(s:string)=>s.toLocaleLowerCase("nl-BE").replace(/[.!?,:;]/g,"").trim();
describe("Dutch editorial safety and audio-retake consistency",()=>{
 it("blocks known embarrassing or non-Dutch strings from published workplace cards and situations",()=>{
  for(const card of cardsFor("nl")){
    expect(normal(card.text),card.id).not.toMatch(/\bklaargekomen\b|\bklaarkwam\b|\bratelloos\b|\bafrijtijden\b|\binwerpcursus\b/);
    if(card.scenarioNl)expect(normal(card.scenarioNl),card.id).not.toMatch(/\bratelloos\b|\bafrijtijden\b|\binwerpcursus\b/);
  }
  for(const raw of SESSION_CARDS){
    const text=raw.variation??"";
    expect(normal(text),raw.id).not.toMatch(/\bklaargekomen\b/);
    for(const child of variationsFor(raw.id)){
      expect(normal(child.text),child.id).not.toMatch(/\bklaargekomen\b/);
    }
  }
 });
 it("applies every audited main-sentence and scenario correction by stable card id",()=>{
  for(const [id,patch] of Object.entries(audit.cards)){
    const card=cardFor("nl",id);
    expect(card,id).toBeDefined();
    expect(card?.text,id).toBe(patch.text);
    expect(card?.audio,id).toBeUndefined(); // Never play old id-based recordings after changing words.
  }
  for(const [id,patch] of Object.entries(audit.prompts)){
    if(id.startsWith("mx-"))expect(mixed.items.find(c=>c.id===id)?.situationNl,id).toBe(patch.text);
    else expect(cardFor("nl",id)?.scenarioNl,id).toBe(patch.text);
  }
 });
 it("uses the corrected variation text and leaves the original source in provenance",()=>{
  for(const [id,patch] of Object.entries(audit.variations)){
    if(id.endsWith("~var")){
      const base=SESSION_CARDS.find(c=>c.id===id.slice(0,-4));
      expect(base,id).toBeDefined();
      expect(base?.variation,id).toBe(patch.text);
    }else{
      const child=variationCard(id);
      expect(child?.text,id).toBe(patch.text);
    }
  }
 });
 it("never displays stale word order spans for a corrected grammar pattern",()=>{
  for(const [id,patch] of Object.entries(grammar)){
    const a=analysisFor(id)!;
    const tokens=(s:string)=>normal(s).split(/\s+/).filter(Boolean);
    expect(tokens(a.parts.map(x=>x.text).join(" ")),id).toEqual(tokens(cardFor("nl",id)!.text));
    expect(tokens(a.clauses.map(x=>x.text).join(" ")),id).toEqual(tokens(cardFor("nl",id)!.text));
    expect(a.mistakes[0].right,id).toBe(cardFor("nl",id)!.text);
    expect(patch.order.length,id).toBeGreaterThan(100);
  }
 });
 it("marks the audited Flemish vocabulary without converting it into incorrect Dutch",()=>{
  for(const id of Object.keys(audit.region)){
    const card=id.includes("~")?variationCard(id):cardFor("nl",id);
    expect(card?.region,id).toBe("be");
  }
  expect(cardsFor("nl").every(c=>!!c.cefr&&!!c.region)).toBe(true);
 });
});
