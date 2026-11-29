import {describe,it,expect} from "vitest";
import {createHash} from "node:crypto";
import {execFileSync} from "node:child_process";
import {mkdtempSync,readFileSync,rmSync,readdirSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import revisions from "@/data/editorial/audit-corrections.json";
import retakes from "@/data/editorial/audio-regeneration-manifest.json";
const audioId=(s:string)=>createHash("sha256").update("nl\0"+s).digest("hex").slice(0,24);
describe("release-specific TTS handoff",()=>{
 it("plans changed and new audio without spending credits or collecting obsolete text",()=>{
  const directory=mkdtempSync(join(tmpdir(),"dutchtap-audio-plan-"));
  try{
   const log=execFileSync(process.execPath,["scripts/prepare-release-audio.mjs","--out",directory],{
     cwd:process.cwd(),encoding:"utf8",timeout:30000,
   });
   const summary=JSON.parse(log);
   expect(summary.dutchNovaCards).toBe(250);
   expect(summary.dutchNovaChildren).toBe(266);
   expect(summary.addedNouns).toBe(300);
   expect(summary.pastVerbs).toBe(150);
   expect(summary.auditedChanges).toBe(retakes.changes.length);
   expect(summary.missingToRecord).toBe(0);
   expect(summary.charactersToRecord).toBe(0);
   const manifest=JSON.parse(readFileSync(join(directory,"manifest.json"),"utf8"));
   expect(manifest.approvedOnly).toBe(true);
   const all=manifest.batches.flatMap((b:{items:Array<{id:string;text:string;lang:string;approved:boolean}>})=>b.items);
   expect(all).toHaveLength(summary.missingToRecord);
   expect(new Set(all.map((x:{id:string})=>x.id)).size).toBe(all.length);
   const obsolete=new Set([
    ...Object.values(revisions.cards).map(x=>x.oldText),
    ...Object.values(revisions.variations).map(x=>x.oldText),
    ...Object.values(revisions.prompts).map(x=>x.oldText),
   ]);
   for(const item of all){
    expect(item.id).toBe(audioId(item.text));
    expect(item.approved).toBe(true);
    expect(item.lang).toBe("nl");
    expect(obsolete.has(item.text),item.text).toBe(false);
   }
   expect(readdirSync(directory).filter(x=>x.endsWith(".ssml"))).toHaveLength(manifest.batches.length);
   expect(manifest.batches).toHaveLength(0);
   // If a future edit adds new text, it must be re-recorded; no stale SSML
   // batches are expected in this completed release.
  }finally{rmSync(directory,{recursive:true,force:true});}
 });
});
