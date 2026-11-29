import {describe,expect,it} from "vitest";
import {dailyQueue,dueForReview,nextReview,estimatedRetention} from "@/lib/flashcards/srs";
import {rateLevel,newReview} from "@/lib/flashcards/engine";
import {PAST_VERBS} from "@/data/simple-past-verbs";
import patches from "@/data/editorial/audit-corrections.json";
import rerecord from "@/data/editorial/audio-regeneration-manifest.json";
import index from "@/data/audio-index.json";
import {createHash} from "node:crypto";
const day=new Date("2026-11-29T10:00:00.000Z");
const next=(hours:number)=>new Date(day.getTime()+hours*3600000);
const identifier=(s:string)=>createHash("sha256").update("nl\0"+s).digest("hex").slice(0,24);
describe("calendar spaced repetition and legacy calibration",()=>{
 it("a previously unrated card is new, while a rated legacy card is due for a first true recall",()=>{
  const existing=newReview("food-01",new Date("2026-11-20T08:00:00Z"));
  expect(dueForReview(undefined,day)).toBe(false);
  expect(dueForReview(existing,day)).toBe(true);
  const review=rateLevel("food-01",existing,"easy",day);
  expect(review.srs?.due).toBeDefined();
  expect(dueForReview(review,day)).toBe(false);
  expect(dueForReview(review,new Date("2026-12-10T10:00:00Z"))).toBe(true);
 });
 it("relearning returns a wrong card earlier than a correctly recalled card",()=>{
  const initial=nextReview(undefined,"good",day);
  const missed=nextReview(initial,"again",next(24));
  const remembered=nextReview(initial,"good",next(24));
  expect(Date.parse(missed.due)-next(24).getTime()).toBe(10*60*1000);
  expect(Date.parse(remembered.due)).toBeGreaterThan(Date.parse(missed.due));
  expect(missed.lapses).toBe(1);
  expect(remembered.lapses).toBe(0);
 });
 it("prioritises due legacy reviews and caps new items per day",()=>{
  const cards=Array.from({length:35},(_,i)=>({id:"item-"+i}));
  const reviews=Object.fromEntries(cards.slice(0,24).map(c=>[c.id,{updatedAt:"2026-11-26T00:00:00Z"}]));
  const q=dailyQueue(cards,reviews,8,20,day);
  expect(q.due).toHaveLength(20);
  expect(q.newCards).toHaveLength(8);
  expect(q.dueTotal).toBe(24);
  expect(q.newTotal).toBe(11);
 });
 it("uses modeled recall as an estimate rather than mislabeling it as tested retention",()=>{
  expect(estimatedRetention([],day)).toBeNull();
  const recent=nextReview(undefined,"easy",day);
  expect(estimatedRetention([{srs:recent}],day)).toBe(100);
 });
});
describe("content and audio safety",()=>{
 it("contains exactly 150 distinct verbs and correct present/past forms for irregular anchors",()=>{
  expect(PAST_VERBS).toHaveLength(150);
  expect(new Set(PAST_VERBS.map(v=>v.lemma)).size).toBe(150);
  const forms=(lemma:string)=>PAST_VERBS.find(x=>x.lemma===lemma)!;
  expect(forms("zijn").present.hij).toBe("is");
  expect(forms("zijn").past.singular).toBe("was");
  expect(forms("gaan").past.plural).toBe("gingen");
  expect(forms("opstaan").past.singular).toBe("stond op");
  expect(forms("uitloggen").past.singular).toBe("logde uit");
  expect(forms("aanmelden").past.hij).toBe("meldde zich aan");
  expect(forms("afmelden").present.ik).toBe("meld me af");
 });
 it("tracks every edited Dutch line and preserves old indexed recordings",()=>{
  const expected=[
   ...Object.entries(patches.cards).map(([id,x])=>({id,kind:"card",oldText:x.oldText,newText:x.text})),
   ...Object.entries(patches.variations).map(([id,x])=>({id,kind:"variation",oldText:x.oldText,newText:x.text})),
   ...Object.entries(patches.prompts).map(([id,x])=>({id,kind:"scenarioNl",oldText:x.oldText,newText:x.text}))
  ];
  expect(new Set(expected.map(x=>x.kind+":"+x.id)).size).toBe(expected.length);
  expect(rerecord.changes).toHaveLength(expected.length);
  for(const entry of expected){
    const recorded=rerecord.changes.find(x=>x.kind===entry.kind&&x.id===entry.id);
    expect(recorded).toMatchObject(entry);
    const oldIndex=index.items[identifier(entry.oldText) as keyof typeof index.items];
    if(oldIndex)expect(oldIndex.text).toBe(entry.oldText);
    expect(entry.newText).not.toBe(entry.oldText);
  }
 });
});
