"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { AppNav } from "@/components/nav/AppNav";
import { useReviews } from "@/lib/flashcards/useReviews";
import { rateLevel, type Level } from "@/lib/flashcards/engine";
import { dailyQueue, estimatedRetention } from "@/lib/flashcards/srs";
import { cardsFor, type LCard } from "@/lib/content/cards";
import { communicationFor, principalAnswers } from "@/lib/practice/communication";
import { DEFAULT_LANG, type Lang } from "@/lib/lang";
type QueueItem={id:string;stage:"review"|"learn"|"recall"};
const dailyCards=(lang:Lang):LCard[] => cardsFor(lang)
  .filter(c=>lang!=="nl"||c.cefr==="A2"||c.cefr==="B1");
const same=(v:string)=>v.normalize("NFC").toLocaleLowerCase("nl-BE")
  .replace(/[.,!?;:]/g,"").replace(/\s+/g," ").trim();
function near(a:string,b:string):boolean{
  if(Math.abs(a.length-b.length)>2)return false;
  const dp=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){let prev=dp[0];dp[0]=i;
    for(let j=1;j<=b.length;j++){const cur=dp[j];dp[j]=Math.min(dp[j]+1,dp[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=cur;}
  }
  return dp[b.length]<=2;
}
export function DailyReview({lang=DEFAULT_LANG}:{lang?:Lang}) {
  const {reviews,ready,persist,status}=useReviews(lang);
  const items=useMemo(()=>dailyCards(lang),[lang]);
  const byId=useMemo(()=>new Map(items.map(c=>[c.id,c])),[items]);
  const [newPerDay,setNewPerDay]=useState(8);
  const overview=useMemo(()=>dailyQueue(items,reviews,newPerDay,20),[items,reviews,newPerDay]);
  const retention=useMemo(()=>estimatedRetention(Object.values(reviews)),[reviews]);
  const [queue,setQueue]=useState<QueueItem[]|null>(null);
  const [position,setPosition]=useState(0);
  const [revealed,setRevealed]=useState(false);
  const [draft,setDraft]=useState("");
  const [results,setResults]=useState({done:0,correct:0});
  const [saving,setSaving]=useState(false);
  const complete=queue!==null&&position>=queue.length;
  const item=queue?.[position];
  const card=item?byId.get(item.id):undefined;
  const accepted=card?principalAnswers(communicationFor(card)).map(x=>x.text):[];
  const matched=revealed&&!!draft.trim()&&accepted.some(ans=>same(ans)===same(draft));
  const close=revealed&&!!draft.trim()&&!matched&&accepted.some(ans=>near(same(ans),same(draft)));
  function begin(){
    const due=overview.due.map(c=>({id:c.id,stage:"review" as const}));
    const fresh=overview.newCards.map(c=>({id:c.id,stage:"learn" as const}));
    const combined:QueueItem[]=[];
    for(const entry of due){combined.push(entry);if(fresh.length&&combined.length%4===0)combined.push(fresh.shift()!);}
    for(const entry of fresh)combined.push(entry);
    setQueue(combined);setPosition(0);setRevealed(false);setDraft("");setResults({done:0,correct:0});
  }
  function advance(){
    setPosition(i=>i+1);setRevealed(false);setDraft("");
  }
  function learnt(){
    if(!item||!queue)return;
    const updated=[...queue];const insertAt=Math.min(updated.length,position+6);
    updated.splice(insertAt,0,{id:item.id,stage:"recall"});
    setQueue(updated);advance();
  }
  async function rate(level:Level){
    if(!card||saving||item?.stage==="learn")return;
    setSaving(true);
    const revised=rateLevel(card.id,reviews[card.id],level);
    const next={...reviews,[card.id]:revised};
    await persist(next,[card.id]);
    setSaving(false);
    setResults(x=>({done:x.done+1,correct:x.correct+(level==="easy"||level==="mastered"?1:0)}));
    advance();
  }
  if(!ready)return <main className="page-pad mx-auto max-w-lg p-6"><p role="status">Loading your saved reviews…</p><AppNav lang={lang}/></main>;
  return <main className="page-pad mx-auto flex min-h-dvh max-w-lg flex-col gap-5 px-5 pt-6">
    <Link href="/" className="text-sm font-bold text-muted">← Today</Link>
    <div><h1 className="text-3xl font-bold">Daily Dutch review</h1>
      <p className="mt-2 text-sm text-muted">Recall first for due cards. New sentences are shown once, then tested after other cards. Your next review dates are saved with your progress.</p></div>
    {!queue?<section className="card flex flex-col gap-4 p-6" data-testid="today-queue">
      <h2 className="text-xl font-bold">{overview.due.length} reviews · {overview.newCards.length} new today</h2>
      <div className="flex items-center justify-between gap-2 text-sm"><span>New sentences per day</span>
      <div className="flex gap-2" role="group" aria-label="Daily new card limit">
        {([5,8,15] as const).map(n=><button type="button" aria-pressed={newPerDay===n}
          className={newPerDay===n?"btn btn-primary":"btn"} key={n} onClick={()=>setNewPerDay(n)}>{n}</button>)}
      </div></div>
      <p className="text-sm text-muted">Your next round draws up to {overview.due.length} due reviews and {overview.newCards.length} new cards. Due reviews come first. {overview.dueTotal>20?String(overview.dueTotal-20)+" more older cards remain in the backlog; you do not have to finish them all today.":""}</p>
      {retention!==null&&<p className="text-sm">Estimated recall today: <strong>{retention}%</strong> (model estimate, not a test result).</p>}
      <button className="btn btn-primary min-h-14" onClick={begin} disabled={!overview.due.length&&!overview.newCards.length}>Start today&apos;s review →</button>
      {overview.due.length===0&&overview.newCards.length===0&&<p>All caught up! Come back when a review is due.</p>}
      <Link href="/flashcards" className="text-sm font-semibold text-accent">Custom sessions & all collections →</Link>
    </section>:complete?<section className="card p-6 text-center">
      <h2 className="text-2xl font-bold">Review complete</h2>
      <p className="mt-3">You rated {results.done} recalled sentences. {results.correct} were remembered easily.</p>
      <p className="mt-2 text-sm text-muted">Difficulty ratings now determine when each sentence is due again, not just its priority inside this session.</p>
      <Link href="/" className="btn btn-primary mt-5">Return to Today</Link>
    </section>:card?<section className="card flex flex-col gap-4 p-5" data-testid="daily-review-card">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted">
        <span>{item?.stage==="learn"?"New · study once":item?.stage==="recall"?"Recall the new sentence":"Due · recall without studying"}</span>
        <span>{position+1} / {queue.length}</span>
      </div>
      <p className="text-xs font-semibold text-accent">{card.collection} · {card.cefr??"A2"} · {card.region==="be"?"Belgian Dutch":""}</p>
      <p className="text-sm font-medium">{item?.stage==="learn"?"Learn this sentence:":"What would you say in Dutch?"}</p>
      <p className="text-lg font-semibold">{card.scenario||card.english}</p>
      {item?.stage==="learn"? <>
        <p className="rounded-xl bg-surface-2 p-4 text-xl font-bold" lang={lang}>{card.text}</p>
        <p className="text-sm text-muted">{card.english}</p>
        <button className="btn btn-primary min-h-12" type="button" onClick={learnt}>I&apos;ve studied it · test me later</button>
      </>:<>
        <label className="text-sm font-semibold" htmlFor="daily-draft">Optional: type your answer before revealing</label>
        <textarea id="daily-draft" className="field min-h-24 p-3" value={draft} onChange={e=>setDraft(e.target.value)}
          disabled={revealed} lang={lang} placeholder="Schrijf je Nederlandse zin…" />
        {!revealed?<button className="btn btn-primary min-h-12" type="button" onClick={()=>setRevealed(true)}>Show model answer</button>:<>
          <div className="rounded-xl bg-surface-2 p-4"><p className="text-xs text-muted">Model sentence</p>
            <p className="mt-2 text-lg font-bold" lang={lang}>{card.text}</p>
            {draft.trim()&&<p className="mt-3 text-sm" role="status">{matched?"✅ Your answer matches an accepted model.":close?"Your answer is close. Check spelling and word order; this is not an automatic fail.":"Your wording differs from stored models. It may still be correct; compare meaning and grammar before rating."}</p>}
          </div>
          <p className="text-sm font-medium">How well could you recall it without looking?</p>
          <div className="grid grid-cols-2 gap-3">
            {([["difficult","Again · forgot"],["medium","Hard · struggled"],["easy","Good · recalled"],["mastered","Easy · immediate"]] as const).map(([grade,label])=>
              <button type="button" key={grade} disabled={saving} className="btn min-h-14 !whitespace-normal" onClick={()=>void rate(grade)}>{label}</button>)}
          </div>
          <p className="text-xs text-muted">You make the final call if you used a correct alternative. These ratings schedule reviews across days and weeks.</p>
        </>}
      </>}
      <p className="text-xs text-muted">{status}</p>
    </section>:<p>Card not found. Return to Today.</p>}
    <AppNav lang={lang}/>
  </main>;
}
