"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PAST_VERBS, type PastVerb } from "@/data/simple-past-verbs";
import { selectNextConcept } from "@/lib/mastery/selection";
import { applyAnswer } from "@/lib/mastery/repetition";
import { createInitialProgress, type Candidate, type ProgressRecord } from "@/lib/mastery/types";
import { loadLocalProgress, saveLocalProgress } from "@/lib/sync/localProgress";
import { AppNav } from "@/components/nav/AppNav";
import { MasteryDots } from "@/components/ui/MasteryDots";
import { celebrateCorrect } from "@/lib/practice/celebrate";
import { useCardAudio } from "@/lib/flashcards/useCardAudio";
import { recordingFor } from "@/lib/speech/recordings";

type Person = "ik" | "hij" | "wij";
type Question = { verb: PastVerb; person: Person; key: string; options: string[] };
type Score = { correct:number; wrong:number };
type Totals = { lifetimeScore:number; totalCorrect:number; totalWrong:number };
const choices: Candidate[] = PAST_VERBS.flatMap((verb) =>
  (["ik", "hij", "wij"] as const).map(person => ({
    conceptKey: `past:${verb.lemma}:${person}`, mode: "past-tense" as const, wordId: verb.lemma,
  })),
);
const byVerb = new Map(PAST_VERBS.map(verb => [verb.lemma, verb]));
const clean = (value:string) => value.normalize("NFC").trim().toLocaleLowerCase("nl-BE")
  .replace(/[.!?]+$/g, "").replace(/\s+/g," ");
function expected(q: Question) { return q.person === "wij" ? q.verb.past.plural : q.person === "hij" ? (q.verb.past.hij ?? q.verb.past.singular) : q.verb.past.singular; }
function makeQuestion(candidate: Candidate): Question {
  const [, lemma, person] = candidate.conceptKey.split(":");
  const verb = byVerb.get(lemma);
  if (!verb) throw new Error("Missing past verb: " + lemma);
  const target = person === "wij" ? verb.past.plural : person === "hij" ? (verb.past.hij ?? verb.past.singular) : verb.past.singular;
  const pool = PAST_VERBS.flatMap(v => [v.past.singular, v.past.hij ?? v.past.singular, v.past.plural])
    .filter(x => x !== target && x !== (person === "wij" ? verb.present.wij : person === "hij" ? verb.present.hij : verb.present.ik));
  const distractors = Array.from(new Set(pool)).sort(() => Math.random() - .5).slice(0, 3);
  const options = [target, ...distractors].sort(() => Math.random() - .5);
  return { verb, person: person === "wij" ? "wij" : person === "hij" ? "hij" : "ik", key:candidate.conceptKey, options };
}
export function PastTenseGame() {
  const [records,setRecords] = useState<Record<string,ProgressRecord>>({});
  const [account,setAccount] = useState(false);
  const [ready,setReady] = useState(false);
  const [q,setQ] = useState<Question|null>(null);
  const [mode,setMode] = useState<"choices"|"type">("choices");
  const [draft,setDraft] = useState("");
  const [answered,setAnswered] = useState<{correct:boolean;answer:string}|null>(null);
  const [score,setScore] = useState<Score>({correct:0,wrong:0});
  const [syncMessage,setSyncMessage] = useState("");
  const [ended,setEnded] = useState(false);
  const { sound, listen, stop } = useCardAudio();
  const [autoplay,setAutoplay] = useState(true);
  const [listeningOnly,setListeningOnly] = useState(false);
  const [revealed,setRevealed] = useState(false);
  const index = useRef(0);
  const startedAt = useRef<string>(new Date().toISOString());
  const recent = useRef<string[]>([]);
  const recordsRef = useRef<Record<string,ProgressRecord>>({});
  const totalsRef = useRef<Totals>({lifetimeScore:0,totalCorrect:0,totalWrong:0});
  const accountRef = useRef(false);

  const pick = useCallback((progress:Record<string,ProgressRecord>) => {
    const candidate = selectNextConcept({candidates:choices,progressByKey:progress,currentQuestionIndex:index.current,recentConceptKeys:recent.current});
    setQ(makeQuestion(candidate)); setDraft("");setAnswered(null);setRevealed(false);
  },[]);
  useEffect(() => {
    let cancelled=false;
    async function init(){
      let data=loadLocalProgress();
      let loggedIn=false;
      try {
        const response=await fetch("/api/progress");
        if(response.ok){ const server=await response.json();if(server && server.progressByKey) {data=server; loggedIn=true;} }
      } catch { /* guest fallback remains available */ }
      if(cancelled)return;
      const savedMode=localStorage.getItem("dutchtap:past-mode");
      if(savedMode==="type" || savedMode==="choices") setMode(savedMode);
      accountRef.current=loggedIn; setAccount(loggedIn);
      recordsRef.current=data.progressByKey??{};setRecords(recordsRef.current);
      totalsRef.current={lifetimeScore:data.lifetimeScore??0,totalCorrect:data.totalCorrect??0,totalWrong:data.totalWrong??0};
      index.current=Object.entries(recordsRef.current).filter(([key])=>key.startsWith("past:")).reduce((n,[,r])=>n+r.seen,0);
      pick(recordsRef.current);setReady(true);
    }
    void init();
    return ()=>{cancelled=true;};
  },[pick]);

  async function submit(raw:string) {
    if(!q||answered)return;
    const normalized=clean(raw);
    const answer=clean(expected(q));
    // Accept a complete typed answer ("ik ging") as well as "ging", and
    // ignore only casing, punctuation and whitespace. Spelling still counts.
    const normalizedWithoutPronoun=normalized.replace(new RegExp(`^${q.person}\\s+`),"");
    const correct=normalizedWithoutPronoun===answer;
    if(correct)celebrateCorrect();
    // Use the indexed full conjugation, not an arbitrary device voice or an unrecorded distractor.
    const selectedForm=q.options.find(option=>clean(option)===normalizedWithoutPronoun);
    const spoken=selectedForm && recordingFor(selectedForm,"nl") ? selectedForm : `${q.person} ${expected(q)}`;
    void listen({text:spoken,lang:"nl"});
    const previous=recordsRef.current[q.key] ?? createInitialProgress({
      conceptKey:q.key,wordId:q.verb.lemma,mode:"past-tense",
    });
    const updated=applyAnswer(previous,correct,index.current);
    const next={...recordsRef.current,[q.key]:updated};
    const nextTotals={lifetimeScore:totalsRef.current.lifetimeScore+(correct?1:0),
      totalCorrect:totalsRef.current.totalCorrect+(correct?1:0),totalWrong:totalsRef.current.totalWrong+(correct?0:1)};
    recordsRef.current=next;totalsRef.current=nextTotals;setRecords(next);
    setScore(s=>({correct:s.correct+(correct?1:0),wrong:s.wrong+(correct?0:1)}));
    setAnswered({correct,answer:raw});recent.current=[...recent.current,q.key].slice(-2);index.current++;
    if(accountRef.current){
      try{
        const res=await fetch("/api/progress",{method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({records:[updated],...nextTotals})});
        if(!res.ok) setSyncMessage("Your answer is saved in this tab, but account sync failed. Try again when online.");
        else setSyncMessage("");
      }catch{setSyncMessage("Could not sync this answer. Check your connection.");}
    }else{
      saveLocalProgress({schemaVersion:1,progressByKey:next,...nextTotals,
        createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});
    }
  }
  function finishRound() {
    stop();setEnded(true);
    const questions = score.correct + score.wrong;
    if (!accountRef.current || questions === 0) return;
    fetch("/api/sessions", {
      method:"POST", headers:{"Content-Type":"application/json"}, keepalive:true,
      body:JSON.stringify({ mode:"past-tense",startedAt:startedAt.current,
        endedAt:new Date().toISOString(),questions,correct:score.correct,wrong:score.wrong,
        scoreEarned:score.correct,accuracy:Math.round(100*score.correct/questions) }),
    }).catch(() => { /* progress records remain available even if session history fails */ });
  }
  const level=q?(records[q.key]?.masteryLevel??0):0;
  const overall=score.correct+score.wrong;
  const prompt=q ? `${q.person} ${q.verb.present[q.person]}` : "";
  const correctForm=q?expected(q):"";
  const pastPrompt=q?`${q.person} ${correctForm}`:"";
  useEffect(()=>{
    if(!q||ended||!autoplay)return;
    void listen({text:`${q.person} ${q.verb.present[q.person]}`,lang:"nl"});
    return stop;
  },[q,ended,autoplay,listen,stop]);
  const accuracy=overall?Math.round(score.correct*100/overall):0;
  const almost=answered && !answered.correct && clean(answered.answer).replace(/^(ik|hij|wij)\s+/,"")!==clean(correctForm)
    ? "Pay attention to the exact past-tense spelling and any separable prefix." : "";
  return <main className="page-pad mx-auto flex min-h-dvh max-w-lg flex-col gap-5 px-5 pt-6">
    <div className="flex items-center justify-between gap-3">
      <Link href="/" className="text-sm font-bold text-muted">← Home</Link>
      <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-bold">Past tense · verleden tijd</span>
    </div>
    <div>
      <h1 className="text-2xl font-bold">Present → Simple past</h1>
      <p className="mt-1 text-sm text-muted">Practise ga → ging, hij is → hij was, and wij gaan → wij gingen. Wrong answers return sooner; mastered verbs appear less.</p>
    </div>
    <div className="card-flat flex items-center justify-between p-3">
      <span className="text-sm font-semibold">This round: {score.correct} correct · {score.wrong} to review</span>
      <span className="text-sm text-muted">{accuracy}%</span>
    </div>
    <fieldset className="flex gap-2 rounded-xl bg-surface-2 p-1" aria-label="Answer method">
      {(["choices","type"] as const).map(item=><button type="button" key={item}
        aria-pressed={mode===item} onClick={()=>{setMode(item);localStorage.setItem("dutchtap:past-mode",item);}}
        className={`min-h-11 flex-1 rounded-lg px-3 text-sm font-semibold ${mode===item?"bg-surface text-foreground shadow-sm":"text-muted"}`}>{item==="choices"?"Show options":"Type answer"}</button>)}
    </fieldset>
    <div className="flex flex-wrap gap-2 text-sm"><button type="button" className="btn" aria-pressed={autoplay} onClick={()=>{if(autoplay)stop();setAutoplay(!autoplay);}}>Autoplay: {autoplay?"on":"off"}</button><button type="button" className="btn" aria-pressed={listeningOnly} onClick={()=>{setListeningOnly(!listeningOnly);setRevealed(false);}}>Listening first: {listeningOnly?"on":"off"}</button></div>
    {!ready?<p role="status">Loading your verb progress…</p>:ended?
      <section className="card p-6 text-center"><h2 className="text-xl font-bold">Round complete</h2><p className="mt-2">You answered {overall} forms with {accuracy}% accuracy.</p><button className="btn btn-primary mt-4" onClick={()=>{setScore({correct:0,wrong:0});startedAt.current=new Date().toISOString();setEnded(false);pick(recordsRef.current);}}>Start another round</button></section>
    :q?<section className="card flex flex-col gap-5 p-5" data-testid="past-tense-game">
      <p className="text-center text-sm text-muted">{q.verb.english} · {q.verb.type}</p>
      <div className="text-center"><p className="text-sm text-muted">Present tense</p><div className="mt-2 flex items-center justify-center gap-2"><button type="button" className="text-3xl font-bold" lang="nl-BE" aria-label="Replay present tense" onClick={()=>void listen({text:prompt,lang:"nl"})}>{listeningOnly&&!revealed&&!answered&&recordingFor(prompt,"nl")?"Listen first":prompt}</button><button type="button" className="btn" aria-label="Play present tense" onClick={()=>void listen({text:prompt,lang:"nl"})}>🔊</button></div>{listeningOnly&&!revealed&&!answered&&recordingFor(prompt,"nl")&&<button type="button" className="mt-2 text-sm underline" onClick={()=>setRevealed(true)}>Show present tense</button>}<p className="mt-4 text-sm text-muted">How do you say this in the simple past?</p><p className="mt-1 text-xl font-bold">{q.person} ______</p></div>
      {mode==="choices" ? <div className="grid grid-cols-2 gap-3">{q.options.map(option=><button
        key={option} type="button" disabled={!!answered} onClick={()=>void submit(option)}
        className={`min-h-14 rounded-xl border-2 px-3 py-2 font-semibold ${answered&&option===correctForm?"border-success bg-success/10":answered&&option===answered.answer?"border-error bg-error/10":"border-border bg-surface"}`}
        lang="nl-BE">{option}</button>)}</div>
      : <form onSubmit={event=>{event.preventDefault();if(draft.trim())void submit(draft);}} className="flex flex-col gap-3">
        <label htmlFor="past-draft" className="text-sm font-medium">Type only the past form (or the full short answer)</label>
        <input id="past-draft" autoComplete="off" autoCapitalize="off" spellCheck={false} value={draft}
          disabled={!!answered} onChange={event=>setDraft(event.target.value)} placeholder={q.person==="wij"?"e.g. gingen":"e.g. ging"}
          className="min-h-12 rounded-xl border border-border bg-surface px-4" />
        {!answered&&<button type="submit" className="btn btn-primary min-h-12" disabled={!draft.trim()}>Check answer</button>}
      </form>}
      {answered&&<div role="status" className="rounded-xl bg-surface-2 p-4 text-sm">
        <p className={`font-bold ${answered.correct?"text-success":"text-error"}`}>{answered.correct?"Correct!":"Not quite."}</p>
        <div className="mt-1 flex items-center gap-2"><button type="button" lang="nl-BE" className="text-left font-bold" onClick={()=>void listen({text:pastPrompt,lang:"nl"})}>{pastPrompt}</button><button type="button" className="btn" aria-label="Play full past tense" onClick={()=>void listen({text:pastPrompt,lang:"nl"})}>🔊</button></div><p>{q.verb.english} (past)</p>
        {q.verb.note&&<p className="mt-2 text-muted">{q.verb.note}</p>}
        {almost&&<p className="mt-2 text-muted">{almost}</p>}
        <button type="button" onClick={()=>{stop();pick(recordsRef.current);}} className="btn btn-primary mt-4 w-full min-h-12">Next verb →</button>
      </div>}
      {sound&&<p role="status" className="text-center text-xs text-muted">{sound}</p>}
      <div className="flex justify-center"><MasteryDots level={level} label="Verb mastery" /></div>
      <button type="button" onClick={finishRound} className="text-sm text-muted underline underline-offset-2">Finish round</button>
    </section>:<p>No verbs available.</p>}
    {account&&<p className="text-xs text-muted">Progress is synced to your DutchTap account.</p>}
    {syncMessage&&<p role="alert" className="text-sm text-error">{syncMessage}</p>}
    <AppNav lang="nl" />
  </main>;
}
