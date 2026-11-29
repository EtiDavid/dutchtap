/**
 * Calendar-based spaced repetition for DutchTap flashcards.
 * This is a conservative FSRS-inspired scheduler, NOT the published FSRS
 * parameterised algorithm. It needs no external API or dependency.
 * Previously saved difficulty buttons are preserved and are not treated as
 * proof that a sentence can be recalled after weeks.
 */
export type SrsGrade = "again" | "hard" | "good" | "easy";
export type SrsState = {
  state: "learning" | "review" | "relearning";
  due: string;                  // ISO timestamp, UTC
  stability: number;            // estimated number of days at ~90% retrievability
  difficulty: number;           // 1 (easy)–10 (hard)
  reps: number;
  lapses: number;
  lastReview: string;
};

const DAY = 86_400_000;
const MINUTE = 60_000;
const cap = (v:number,lo:number,hi:number) => Math.min(hi,Math.max(lo,v));
const finite = (n: unknown, fallback: number) => typeof n==="number" && Number.isFinite(n) ? n : fallback;

export function nextReview(previous: SrsState | undefined, grade: SrsGrade, date = new Date()): SrsState {
  const now = date.getTime();
  const prior: SrsState = previous ?? {
    state:"learning", due:date.toISOString(), stability:0.25, difficulty:5, reps:0,lapses:0,lastReview:date.toISOString(),
  };
  const last = Date.parse(prior.lastReview);
  const elapsed = Math.max(0, (now-(Number.isFinite(last)?last:now))/DAY);
  const stability = cap(finite(prior.stability,0.25),0.05,3650);
  const difficulty = cap(finite(prior.difficulty,5),1,10);
  const retrievability = Math.pow(0.9, elapsed/stability);
  const reps = prior.reps + 1;
  const lapse = grade === "again";
  const lapses = prior.lapses + (lapse?1:0);
  const newDifficulty = cap(difficulty + (grade==="again"?0.85:grade==="hard"?0.24:grade==="good"?-0.18:-0.50),1,10);
  let newStability:number;
  let delay:number;
  let state:SrsState["state"];
  if (lapse) {
    // A missed card returns for short-term relearning, then a later review.
    newStability = cap(Math.min(stability*0.42,0.55),0.08,0.55);
    delay = 10*MINUTE;
    state = "relearning";
  } else {
    const multiplier = grade==="hard"?1.2:grade==="good"?2.0:3.0;
    const recovery = cap((1-retrievability)*2,0,1.3);
    const challenge = cap((11-newDifficulty)/6,0.22,1.55);
    newStability = cap(stability * (multiplier + recovery)*challenge, 0.1,3650);
    if(prior.state==="learning" && grade==="hard") { delay=10*MINUTE; state="learning"; }
    else if(prior.state==="learning" && grade==="good") { delay=DAY; state="review";newStability=Math.max(newStability,1); }
    else if(prior.state==="relearning" && grade==="hard") { delay=10*MINUTE;state="relearning"; }
    else { delay = Math.round(newStability*DAY); state="review"; }
  }
  return {state, due:new Date(now+delay).toISOString(),
    stability:Math.round(newStability*100)/100, difficulty:Math.round(newDifficulty*100)/100,
    reps,lapses,lastReview:date.toISOString()};
}

/** Historical reviews have no reliable time schedule: offer calibration, not fake "mastery". */
export function dueForReview(review: {srs?:SrsState; updatedAt?:string}|undefined, now=new Date()): boolean {
  if(!review)return false; // new cards are counted separately
  if(!review.srs)return true; // legacy records need an honest first spaced recall
  const parsed=Date.parse(review.srs.due);
  return !Number.isFinite(parsed)||parsed<=now.getTime();
}
export function dailyQueue<T extends {id:string;collection?:string}>(cards:readonly T[],
 reviews:Record<string,{srs?:SrsState;updatedAt?:string}>,newLimit=8,reviewLimit=20,now=new Date()) {
  const due=cards.filter(x=>dueForReview(reviews[x.id],now)).sort((a,b)=>{
    const da=reviews[a.id]?.srs?.due ?? "0000";
    const db=reviews[b.id]?.srs?.due ?? "0000";
    return da.localeCompare(db);
  });
  const fresh=cards.filter(x=>!reviews[x.id]);
  // Interleave distinct collections for both overdue and new cards.
  // Within each collection the original due-date ordering is preserved.
  // This avoids forcing a learner through hundreds of one collection before
  // seeing the first DutchNova or Workplace review.
  const interleave=(source:T[],limit:number):T[]=>{
    const groups=new Map<string,T[]>();
    for(const card of source){
      const label=card.collection??"all";
      if(!groups.has(label))groups.set(label,[]);
      groups.get(label)!.push(card);
    }
    const selected:T[]=[];
    while(selected.length<limit && selected.length<source.length){
      let moved=false;
      for(const group of groups.values()){
        if(selected.length>=limit)break;
        const item=group.shift();
        if(item){selected.push(item);moved=true;}
      }
      if(!moved)break;
    }
    return selected;
  };
  return {due:interleave(due,reviewLimit),newCards:interleave(fresh,newLimit),
    dueTotal:due.length,newTotal:fresh.length};
}
export function estimatedRetention(reviews:ReadonlyArray<{srs?:SrsState}>, now = new Date()):number|null{
  const valid=reviews.flatMap(x=>x.srs?[x.srs]:[]);
  if(!valid.length)return null;
  const value=valid.reduce((sum,r)=>{
    const elapsed=Math.max(0,(now.getTime()-Date.parse(r.lastReview))/DAY);
    return sum+Math.pow(.9,elapsed/Math.max(.05,r.stability));
  },0)/valid.length;
  return Math.round(value*100);
}
