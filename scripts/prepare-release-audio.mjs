// Prepare ONLY this DutchTap release's Dutch audio targets.
// Read-only content & index scan; no ElevenLabs requests, no R2 uploads.
//   node scripts/prepare-release-audio.mjs
//   node scripts/prepare-release-audio.mjs --out audio-export/release-nov2026
// Creates the manifest expected by generate-learning-audio.mjs.
import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const read=name=>JSON.parse(fs.readFileSync(path.join(root,"data",name),"utf8"));
const audioId=text=>createHash("sha256").update("nl\0"+text).digest("hex").slice(0,24);
const parseEmbeddedJson=filename=>{
 const source=fs.readFileSync(path.join(root,"data",filename),"utf8");
 const start=source.indexOf("= ["),end=source.lastIndexOf("];");
 if(start<0||end<0)throw Error("Cannot safely locate JSON array in "+filename);
 return JSON.parse(source.slice(start+2,end+1));
};
const outputArg=()=>{
 const index=process.argv.indexOf("--out");
 if(index<0)return path.join(root,"audio-export","release-nov2026");
 if(!process.argv[index+1]||process.argv[index+1].startsWith("--"))
   throw Error("Provide an output directory after --out");
 return path.resolve(process.argv[index+1]);
};
const xml=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
export function releaseAudioPlan(){
 const edits=read("editorial/audit-corrections.json");
 const obsolete=new Set([
   ...Object.values(edits.cards).map(x=>x.oldText),
   ...Object.values(edits.variations).map(x=>x.oldText),
   ...Object.values(edits.prompts).map(x=>x.oldText),
 ]);
 const items=new Map();
 function add(text,role){
   if(typeof text!=="string"||!text.trim())throw Error("Missing audio target: "+role);
   if(obsolete.has(text))throw Error("Release planner encountered superseded audio text for "+role+": "+text);
   const id=audioId(text);
   const previous=items.get(id);
   if(previous){if(!previous.roles.includes(role))previous.roles.push(role);return;}
   items.set(id,{id,lang:"nl",text,roles:[role],approved:true,existingAudio:""});
 }
 const original=read("dutchnova-1-cards.json");
 const extensions=[read("dutchnova-1-expansion-a.json"),read("dutchnova-1-expansion-b.json")];
 const cards=[...original.cards,...extensions.flatMap(x=>x.cards)];
 if(cards.length!==250)throw Error("Expected precisely 250 DutchNova cards");
 for(const card of cards)add(edits.cards[card.id]?.text??card.text,"dutchnova-card:"+card.id);
 const children={
   ...read("dutchnova-1-variations.json"),
   ...extensions[0].variations,
   ...extensions[1].variations,
 };
 const childRows=Object.values(children).flat();
 if(childRows.length!==266)throw Error("Expected 266 tracked DutchNova variations");
 for(const child of childRows)add(edits.variations[child.id]?.text??child.text,"dutchnova-variation:"+child.id);
 const nouns=parseEmbeddedJson("nouns-expanded.ts");
 if(nouns.length!==300)throw Error("Expected precisely 300 new nouns");
 for(const noun of nouns){
   add(noun.article+" "+noun.singular,"noun-singular:"+noun.id);
   add("de "+noun.plural,"noun-plural:"+noun.id);
 }
 const verbs=parseEmbeddedJson("simple-past-verbs.ts");
 if(verbs.length!==150)throw Error("Expected precisely 150 past-tense verbs");
 for(const verb of verbs){
   add(verb.lemma,"past-lemma:"+verb.lemma);
   for(const subject of ["ik","hij","wij"]){
     add(subject+" "+verb.present[subject],"past-present:"+verb.lemma+":"+subject);
     const past=subject==="wij"?verb.past.plural:
       subject==="hij"?(verb.past.hij??verb.past.singular):verb.past.singular;
     add(subject+" "+past,"past-simple:"+verb.lemma+":"+subject);
   }
 }
 const retakes=read("editorial/audio-regeneration-manifest.json").changes;
 for(const entry of retakes){
   if(!entry.oldText || !entry.newText || entry.oldText===entry.newText)
     throw Error("Invalid retake row: "+entry.id);
   add(entry.newText,"revised-"+entry.kind+":"+entry.id);
 }
 const indexed=read("audio-index.json");
 if(indexed.version!==1||!indexed.items)throw Error("Unexpected audio index format");
 const all=[...items.values()];
 const recorded=all.filter(row=>indexed.items[row.id]?.text===row.text);
 const missing=all.filter(row=>indexed.items[row.id]?.text!==row.text);
 return {all,recorded,missing,coverage:{
   dutchNovaCards:cards.length,dutchNovaChildren:childRows.length,
   addedNouns:nouns.length,pastVerbs:verbs.length,auditedChanges:retakes.length,
   uniqueUtterances:all.length,indexedAlready:recorded.length,
   missingToRecord:missing.length,charactersToRecord:missing.reduce((n,row)=>n+row.text.length,0)
 }};
}
function output(plan,out){
 const batches=[];
 let current=[],characters=0;
 for(const row of plan.missing){
   if(current.length && (current.length>=50 || characters+row.text.length>8000)){
     batches.push(current); current=[]; characters=0;
   }
   current.push(row);characters+=row.text.length;
 }
 if(current.length)batches.push(current);
 const manifest={version:1,language:"nl",approvedOnly:true,pauseSeconds:3,
   campaign:"dutchtap-2026-11-29-release",createdAt:new Date().toISOString(),
   inventory:plan.all.length,existing:plan.recorded.length,
   batches:batches.map((items,i)=>({id:"nl-release-"+String(i+1).padStart(3,"0"),items}))};
 fs.mkdirSync(out,{recursive:true});
 fs.writeFileSync(path.join(out,"manifest.json"),JSON.stringify(manifest,null,2)+"\n");
 for(const batch of manifest.batches){
   fs.writeFileSync(path.join(out,batch.id+".txt"),batch.items.map(row=>row.text).join("\n\n")+"\n");
   fs.writeFileSync(path.join(out,batch.id+".ssml"),
     "<speak>\n"+batch.items.map(row=>xml(row.text)).join('\n<break time="3s" />\n')+"\n</speak>\n");
 }
 fs.writeFileSync(path.join(out,"README.txt"),
   "Release-specific, text-hashed Dutch recordings. Do NOT synthesize old-text versions. Review Dutch before incurring paid TTS costs. Use per-clip generation or a provider supporting SSML; never assume blank lines create true 3-second silence. The saved manifest is compatible with generate-learning-audio.mjs. Already indexed recordings are intentionally excluded.\n");
 return manifest;
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const plan=releaseAudioPlan();
 const out=outputArg();
 const manifest=output(plan,out);
 console.log(JSON.stringify({...plan.coverage,batches:manifest.batches.length,out},null,2));
}
