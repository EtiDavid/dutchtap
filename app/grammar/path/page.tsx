import Link from "next/link";
import {AppNav} from "@/components/nav/AppNav";
import {GRAMMAR_AREAS} from "@/lib/content/collections";
import {grammarStages} from "@/lib/content/learningTags";
export default function LearningPathPage(){
 return <main className="page-pad mx-auto flex min-h-dvh max-w-lg flex-col gap-6 px-5 pt-6">
  <Link href="/" className="text-sm font-bold text-muted">← Today</Link>
  <div><h1 className="text-3xl font-bold">Your Dutch grammar path</h1>
   <p className="mt-2 text-sm text-muted">Suggested order from A2 toward B2. Everything remains available; this is guidance, not a gate or an official level certificate.</p></div>
  {grammarStages.map(stage=><section key={stage.stage} className="card p-5">
   <p className="text-xs font-bold uppercase text-accent">Stage {stage.stage} · {stage.cefr}</p>
   <h2 className="mt-2 text-xl font-bold">{stage.name}</h2><p className="mt-2 text-sm text-muted">{stage.description}</p>
   <div className="mt-4 flex flex-col gap-2">
    {stage.topics.map(topic=><Link key={topic} href={"/flashcards?new=grammar:"+topic} className="btn !justify-between !text-left">
       <span>{GRAMMAR_AREAS[topic as keyof typeof GRAMMAR_AREAS]}</span><span aria-hidden>→</span>
      </Link>)}
   </div>
  </section>)}
  <AppNav lang="nl"/>
 </main>;
}
