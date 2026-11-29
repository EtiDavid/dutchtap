import Link from "next/link";
import { AppNav } from "@/components/nav/AppNav";
import { Icon } from "@/components/ui/Icon";

const games = [
  { href:"/game/article", title:"De or Het", description:"Practise the article for everyday and IT nouns.", example:"de server · het netwerk" },
  { href:"/game/demonstrative", title:"Deze · Dit · Die · Dat", description:"Choose this or that using the same noun collection.", example:"deze server · dit netwerk" },
  { href:"/game/past", title:"Past tense", description:"Convert the present into the simple past. Show options or type.", example:"ga → ging · is → was" },
  { href:"/game/adjective", title:"Adjective endings", description:"Practise whether an adjective needs -e.", example:"een nieuw huis · de nieuwe laptop" },
  { href:"/dictation", title:"Dictation", description:"Listen to a real recording and type the exact Dutch sentence.", example:"Luister → typ → controleer" },
];
export default function GamesPage() {
  return <main className="page-pad mx-auto flex min-h-dvh max-w-lg flex-col gap-6 px-5 pt-6">
    <div><Link href="/" className="text-sm font-bold text-muted">← Today</Link>
      <h1 className="mt-4 text-3xl font-bold">Quick games</h1>
      <p className="mt-2 text-sm text-muted">Four focused games. Mistakes return sooner; strong answers appear less often. No new audio required.</p>
    </div>
    <div className="grid gap-3">
      {games.map(game=><Link key={game.href} href={game.href} className="card flex items-start gap-4 p-5 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent"><Icon name="spark" className="h-6 w-6"/></span>
        <span><span className="block text-lg font-bold">{game.title}</span><span className="mt-1 block text-sm text-muted">{game.description}</span>
          <span className="mt-2 block text-sm font-medium">{game.example}</span>
        </span>
      </Link>)}
    </div>
    <section className="card-flat flex flex-col gap-3 p-5">
      <h2 className="text-lg font-bold">Review & explore</h2>
      <Link href="/game/weak-review" className="btn !justify-between">Review weak words <span aria-hidden>→</span></Link>
      <Link href="/grammar/path" className="btn !justify-between">A2 → B2 grammar path <span aria-hidden>→</span></Link>
      <Link href="/reports" className="btn !justify-between">My sentence reports <span aria-hidden>→</span></Link>
      <Link href="/vocabulary" className="btn !justify-between">Vocabulary dictionary <span aria-hidden>→</span></Link>
    </section>
    <AppNav lang="nl" />
  </main>;
}
