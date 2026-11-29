// Check every text change against the installed audio index.
// Read-only by default: neither calls ElevenLabs nor uploads to R2.
// Run: node scripts/check-audio-retakes.mjs [--write]
import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
const patches=read("data/editorial/audit-corrections.json");
const manifest=read("data/editorial/audio-regeneration-manifest.json");
const index=read("data/audio-index.json");
if(index.version!==1||!index.items)throw Error("Unsupported audio index");
const hash=text=>createHash("sha256").update("nl\0"+text).digest("hex").slice(0,24);
const indexed=text=>index.items[hash(text)]?.text===text?index.items[hash(text)]:undefined;
const expected=[
 ...Object.entries(patches.cards).map(([id,x])=>({id,kind:"card",oldText:x.oldText,newText:x.text})),
 ...Object.entries(patches.variations).map(([id,x])=>({id,kind:"variation",oldText:x.oldText,newText:x.text})),
 ...Object.entries(patches.prompts).map(([id,x])=>({id,kind:"scenarioNl",oldText:x.oldText,newText:x.text})),
];
const byKey=new Map(manifest.changes.map(x=>[x.kind+":"+x.id,x]));
for(const expectedRow of expected){
 const row=byKey.get(expectedRow.kind+":"+expectedRow.id);
 if(!row||row.oldText!==expectedRow.oldText||row.newText!==expectedRow.newText)
   throw Error("Missing/stale rerecord flag: "+expectedRow.kind+":"+expectedRow.id);
}
if(expected.length!==manifest.changes.length)throw Error("Manifest contains stale or duplicate changes");
const rows=manifest.changes.map(row=>{
 const old=indexed(row.oldText);const newer=indexed(row.newText);
 return {...row,oldHadIndexedAudio:!!old,oldAudioPath:old?.path??null,
   newHasIndexedAudio:!!newer,newAudioPath:newer?.path??null,
   action:newer?"reuse-current-recording":"record-new-text"};
});
const unresolved=rows.filter(x=>!x.newHasIndexedAudio);
const previouslyRecorded=rows.filter(x=>x.oldHadIndexedAudio);
const report={
 source:"Existing 2026-11-29 content audit + live audio-index.json",
 note:"Index proof only. R2 object availability is separate. Old MP3 files are never deleted automatically.",
 revised:rows.length,previouslyRecorded:previouslyRecorded.length,
 replacementsNotYetRecorded:unresolved.length,changes:rows,
};
if(process.argv.includes("--write")){
 const target=path.join(root,"docs/audits/audio-retakes-resolved.json");
 fs.mkdirSync(path.dirname(target),{recursive:true});
 fs.writeFileSync(target,JSON.stringify(report,null,2)+"\n");
}
console.log(JSON.stringify({revised:report.revised,previouslyRecorded:report.previouslyRecorded,
 replacementsNotYetRecorded:report.replacementsNotYetRecorded,
 nextStep:"Generate only the missing new texts after review; never relink an old clip to a changed sentence."}));
