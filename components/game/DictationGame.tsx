"use client";
import {useMemo,useRef,useState} from "react";
import Link from "next/link";
import {AppNav} from "@/components/nav/AppNav";
import {cardsFor,type LCard} from "@/lib/content/cards";
import {recordingFor} from "@/lib/speech/recordings";
import {useReviews} from "@/lib/flashcards/useReviews";
import {rateLevel} from "@/lib/flashcards/engine";
import {dailyQueue} from "@/lib/flashcards/srs";
const clean=(s:string)=>s.normalize("NFC").toLocaleLowerCase("nl-BE")
  .replace(/[.,!?;:]/g,"").replace(/\s+/g," ").trim();
const split=(s:string)=>clean(s).split(" ").filter(Boolean);
function countMistakes(a:string,b:string):number{
  const x=clean(a),y=clean(b);const last=Array.from({length:y.length+1},(_,i)=>i);
  for(let i=1;i<=x.length;i++){let p=last[0];last[0]=i;for(let j=1;j<=y.length;j++){
    const t=last[j];last[j]=Math.min(last[j]+1,last[j-1]+1,p+(x[i-1]===y[j-1]?0:1));p=t;
  }}return last[y.length];
}
export function DictationGame(){
  const {reviews,ready,persist,status}=useReviews("nl");
  const audio=useRef<HTMLAudioElement|null>(null);
  const [picked,setPicked]=useState<LCard|null>(null);
  const [draft,setDraft]=useState("");
  const [checked,setChecked]=useState(false);
  const [speed,setSpeed]=useState<"normal"|"slow">("normal");
  const [score,setScore]=useState({correct:0,attempted:0});
  const [busy,setBusy]=useState(false);
  const pool=useMemo(()=>cardsFor("nl").filter(c=>c.collection!=="grammar" && !!recordingFor(c.text,"nl")),[ ]);
  const next=()=>{audio.current?.pause();setChecked(false);setDraft("");
    const queue=dailyQueue(pool,reviews,0,20);
    const candidates=queue.due.length?queue.due:pool;
    const available=candidates.filter(c=>c.id!==picked?.id);
    setPicked((available.length?available:candidates)[Math.floor(Math.random()*(available.length||candidates.length))]??null);
  };
  const path=picked?recordingFor(picked.text,"nl"):undefined;
  async function play(){if(!path)return;audio.current?.pause();const player=new Audio(path);audio.current=player;player.playbackRate=speed==="slow"?.75:1;
    try{await player.play();}catch{/* network failure handled by the browser's audio controls */}}
  async function check(){if(!picked||!draft.trim()||checked||busy)return;
    const difference=countMistakes(draft,picked.text);
    setBusy(true);
    const answer=rateLevel(picked.id,reviews[picked.id],difference===0?"easy":difference<=2?"medium":"difficult");
    await persist({...reviews,[picked.id]:answer},[picked.id]);setBusy(false);setChecked(true);
    setScore(s=>({correct:s.correct+(difference===0?1:0),attempted:s.attempted+1}));}
  const typed=split(draft),expected=split(picked?.text??"");
  return <main className="page-pad mx-auto flex min-h-dvh max-w-lg flex-col gap-5 px-5 pt-6">
    <Link href="/games" className="text-sm font-bold text-muted">← Games</Link>
    <div><h1 className="text-3xl font-bold">Dutch dictation</h1>
      <p className="mt-2 text-sm text-muted">Listen to a real DutchTap recording, type what you hear, and compare the exact words. Punctuation and capitalization do not affect your score.</p></div>
    <p className="text-sm text-muted" role="status">{ready?score.correct+"/"+score.attempted+" exact · "+status:"Loading your review history…"}</p>
    {!picked?<section className="card p-6"><p className="mb-4 text-sm">Recorded sentences ready: {pool.length}. Changed sentences with outdated recordings are excluded until rerecorded.</p>
      <button disabled={!ready||pool.length===0} type="button" className="btn btn-primary min-h-14 w-full" onClick={next}>Start dictation →</button></section>
    :<section className="card flex flex-col gap-4 p-5" data-testid="dictation-game">
      <div className="flex items-center justify-between gap-3"><span className="text-sm text-muted">{picked.collection} · {picked.category}</span>
        <button type="button" className="btn" aria-pressed={speed==="slow"} onClick={()=>setSpeed(s=>s==="slow"?"normal":"slow")}>{speed==="slow"?"0.75× slow":"1× normal"}</button></div>
      <button type="button" className="btn btn-primary min-h-16 w-full text-lg" onClick={()=>void play()}>🔊 Play recording</button>
      <label htmlFor="dictation-draft" className="font-semibold">Write exactly what you hear</label>
      <textarea id="dictation-draft" value={draft} disabled={checked} onChange={event=>setDraft(event.target.value)} lang="nl-BE"
        placeholder="Typ de Nederlandse zin…" className="field min-h-28 p-4" />
      {!checked?<button disabled={!draft.trim()||busy} type="button" onClick={()=>void check()} className="btn btn-primary min-h-12">Check spelling</button>:<>
        <div className="rounded-xl bg-surface-2 p-4">
          <p className="text-sm font-bold">{clean(draft)===clean(picked.text)?"✅ Exact match!":"Compare your answer with the recorded sentence:"}</p>
          <p className="mt-2 text-lg font-semibold" lang="nl-BE">{expected.map((word,i)=><span key={i} className={typed[i]===word?"":"rounded-sm bg-accent-soft underline decoration-accent"}>{i>0?" ":""}{word}</span>)}</p>
          <p className="mt-2 text-sm text-muted">{picked.english}</p>
          {clean(draft)!==clean(picked.text)&&<p className="mt-2 text-xs text-muted">Your input: {draft}. Your card was scheduled for another review. Different word order counts here because dictation tests exact listening, not translation.</p>}
        </div><button className="btn btn-primary min-h-12" type="button" onClick={next}>Next recording →</button>
      </>}
    </section>}
    <AppNav lang="nl"/>
  </main>;
}
