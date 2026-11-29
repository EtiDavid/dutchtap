// Resume-safe, RELEASE-ONLY DutchTap TTS generation across two separate ElevenLabs
// Starter accounts. Never spends credits without --apply.
// Use one ELEVENLABS_API_KEY at a time (or explicit _A/_B keys); never pass keys on CLI.
//   node scripts/record-release-two-accounts.mjs
//   node scripts/record-release-two-accounts.mjs --account b --sample 3 --apply
//   node scripts/record-release-two-accounts.mjs --account b --apply
//   node scripts/record-release-two-accounts.mjs --account a --apply
// Requires ELEVENLABS_VOICE_ID and ELEVENLABS_API_KEY for one-account-at-a-time runs.
// Named ELEVENLABS_API_KEY_A/B remain supported for preconfigured two-account runs.
// Default character allowances based on the user's screenshots:
// B: 8,000 of ~9,330 remaining; A: 30,000 of 40,000 remaining.
// This is a character cap, NOT a provider-confirmed credit guarantee.
import {loadEnvFile} from "node:process";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
import {readFileSync,writeFileSync,mkdirSync,existsSync} from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {releaseAudioPlan} from "./prepare-release-audio.mjs";

const root=fileURLToPath(new URL("../",import.meta.url));
for(const file of [".env.local",".env"]){
  try{loadEnvFile(path.join(root,file));}catch(e){if(e.code!=="ENOENT")throw e;}
}
const args=process.argv.slice(2);
const opt=(name,defaultValue)=>{
 const at=args.indexOf(name);
 if(at<0)return defaultValue;
 if(!args[at+1]||args[at+1].startsWith("--"))throw Error("Missing "+name);
 return args[at+1];
};
const safeInt=(value,label)=>{
 const n=Number(value);
 if(!Number.isSafeInteger(n)||n<0)throw Error(label+" must be a nonnegative integer");
 return n;
};
const account=opt("--account","both").toLowerCase();
if(!["a","b","both"].includes(account))throw Error("--account must be a, b or both");
const perAccount={a:safeInt(opt("--budget-a","30000"),"--budget-a"),
                  b:safeInt(opt("--budget-b","8000"),"--budget-b")};
const sampleCount=safeInt(opt("--sample","0"),"--sample");
const apply=args.includes("--apply");
if(sampleCount>10)throw Error("Sample is limited to 10 voice-test clips");
const model=process.env.ELEVENLABS_MODEL_ID||"eleven_multilingual_v2";
if(!["eleven_multilingual_v2","eleven_flash_v2_5","eleven_turbo_v2_5"].includes(model))
 throw Error("Use a supported Dutch-capable model and review its credit pricing first.");
const voice=process.env.ELEVENLABS_VOICE_ID;
const audioDir=path.join(root,"audio-generated");
const statePath=path.join(audioDir,"generation-state.json");
const bindingPath=path.join(audioDir,"release-account-bindings.json");
function readJSON(file,fall){
 if(!existsSync(file))return fall;
 return JSON.parse(readFileSync(file,"utf8"));
}
function actualUsage(){
 const state=readJSON(statePath,{clips:{}});
 return Object.values(state.clips||{}).reduce((out,clip)=>{
   if(clip.campaignLabel==="release_a")out.a+=clip.text?.length||0;
   if(clip.campaignLabel==="release_b")out.b+=clip.text?.length||0;
   return out;
 },{a:0,b:0});
}
const plan=releaseAudioPlan();
const localState=readJSON(statePath,{clips:{}});
function installedOrGenerated(row){
 const clip=localState.clips?.[row.id];
 if(!clip)return false;
 const pathname=path.join(audioDir,row.id+".mp3");
 if(clip.text!==row.text||!existsSync(pathname))throw Error("Generated clip state incomplete for "+row.id+". Inspect before rerunning paid requests.");
 const bytes=readFileSync(pathname);
 const digest=createHash("sha256").update(bytes).digest("hex");
 if(clip.checksum!==digest)throw Error("Audio checksum mismatch: "+row.id);
 if(clip.model!==model||clip.voice!==voice)
   throw Error("Earlier clip used different model/voice: "+row.id+". Keep voice consistent.");
 return true;
}
const usage=actualUsage();
const remaining={a:Math.max(0,perAccount.a-usage.a),b:Math.max(0,perAccount.b-usage.b)};
const pending=plan.missing.filter(row=>!installedOrGenerated(row));
const assigned={a:[],b:[]};
const leftovers=[];
const order=account==="a"?["a"]:account==="b"?["b"]:["b","a"];
function apiKeyFor(label){
 const specific=process.env["ELEVENLABS_API_KEY_"+label.toUpperCase()];
 const common=process.env.ELEVENLABS_API_KEY;
 // For one-account-at-a-time use, one pre-existing key is enough.
 // The account label still binds usage/checkpoints to a specific API key.
 if(account!=="both" && specific && common && specific!==common)
   throw Error("Both a general ElevenLabs key and an account-specific key are configured but differ. Resolve locally before spending credits.");
 return specific || (account==="both" ? undefined : common);
}

for(const row of pending){
 const eligible=order.find(k=>remaining[k]>=row.text.length);
 if(!eligible){leftovers.push(row);continue;}
 assigned[eligible].push(row);remaining[eligible]-=row.text.length;
}
const report={mode:apply?"PAID":"DRY RUN",model,
 releaseTargets:plan.coverage.uniqueUtterances,indexedAlready:plan.coverage.indexedAlready,
 originallyMissing:plan.coverage.missingToRecord,
 savedGeneratedClips:plan.missing.length-pending.length,
 pendingClips:pending.length,pendingCharacters:pending.reduce((s,x)=>s+x.text.length,0),
 accountA:{budgetCharacters:perAccount.a,previouslySpentCharacters:usage.a,
          apiKeyConfigured:(account==="a"||account==="both") && !!apiKeyFor("a"),
          selectedClips:assigned.a.length,selectedCharacters:assigned.a.reduce((s,x)=>s+x.text.length,0)},
 accountB:{budgetCharacters:perAccount.b,previouslySpentCharacters:usage.b,
          apiKeyConfigured:(account==="b"||account==="both") && !!apiKeyFor("b"),
          selectedClips:assigned.b.length,selectedCharacters:assigned.b.reduce((s,x)=>s+x.text.length,0)},
 notYetAssigned: leftOversReport(leftovers),
 voiceConfigured:!!voice,
 message:"A=40k screenshot; B=9,330 remaining screenshot. Read --apply and model credit charges carefully.",
};
function leftOversReport(x){return {clips:x.length,characters:x.reduce((n,r)=>n+r.text.length,0)};}
console.log(JSON.stringify(report,null,2));
if(!apply)process.exit(0);
if(!voice||!/^[a-zA-Z0-9_-]+$/.test(voice))throw Error("Set a Dutch-accessible ELEVENLABS_VOICE_ID in .env.local first.");
for(const label of order){
 if(assigned[label].length && !apiKeyFor(label))
   throw Error("Set ELEVENLABS_API_KEY in .env.local (or ELEVENLABS_API_KEY_"+label.toUpperCase()+"). Never paste the API key into chat.");
}
if(account==="both" && leftovers.length && sampleCount===0)throw Error("Not enough combined character budget to cover the release. Review dry-run and adjust per-account limits deliberately.");
mkdirSync(audioDir,{recursive:true});
const fingerprint=key=>createHash("sha256").update(key).digest("hex");
const bindings=readJSON(bindingPath,{});
for(const label of order){
 const key=apiKeyFor(label);
 if(!key)continue;
 const saved=bindings[label];
 if(saved && saved!==fingerprint(key))throw Error("Different API key for account "+label+" than previous campaign: investigate before proceeding.");
 if(Object.entries(bindings).some(([k,f])=>k!==label&&f===fingerprint(key)))
   throw Error("The same ElevenLabs key was configured for BOTH accounts. Stop to prevent double spending.");
 bindings[label]=fingerprint(key);
}
writeFileSync(bindingPath,JSON.stringify(bindings,null,2)+"\n",{mode:0o600});
let totalRun=0;
for(const label of order){
 const selected=sampleCount?assigned[label].slice(0,Math.max(0,sampleCount-totalRun)):assigned[label];
 if(selected.length===0)continue;
 const dir=path.join(root,"audio-export","release-nov2026","account-"+label);
 mkdirSync(dir,{recursive:true});
 const manifestPath=path.join(dir,"manifest.json");
 writeFileSync(manifestPath,JSON.stringify({
  version:1,language:"nl",approvedOnly:true,campaign:"release_nov2026_"+label,
  batches:[{id:"release-"+label,items:selected}]
 },null,2)+"\n");
 const key=apiKeyFor(label);
 const env={...process.env,ELEVENLABS_API_KEY:key,ELEVENLABS_VOICE_ID:voice,ELEVENLABS_MODEL_ID:model};
 // The generator is intentionally sequential and never retries a potentially
 // charged POST. Existing checksummed MP3s can be reused after a partial run.
 let completed=0;
 while(completed<selected.length){
  const maxClips=Math.min(50,selected.length-completed);
  const attempt=spawnSync(process.execPath,[
    path.join(root,"scripts","generate-learning-audio.mjs"),
    "--manifest",manifestPath,"--max-characters","8000",
    "--max-clips",String(maxClips),"--campaign-label","release_"+label,"--apply"
  ],{cwd:root,env,stdio:"inherit"});
  if(attempt.error)throw attempt.error;
  if(attempt.status!==0)throw Error("TTS stopped for account "+label+". Saved files remain, check usage before restarting.");
  const newUsage=actualUsage();
  if(newUsage[label] > perAccount[label])
    throw Error("Reached account "+label+" cap: STOP and inspect usage.");
  const files=selected.filter(row=>existsSync(path.join(audioDir,row.id+".mp3")));
  if(files.length<=completed)throw Error("No progress recorded, stopping to prevent duplicate paid requests.");
  completed=files.length;
  totalRun+=Math.min(maxClips,files.length);
  if(sampleCount)break;
 }
 console.log("Account "+label+": "+completed+" clips saved locally. Listen to samples before installing or uploading.");
 if(sampleCount)break;
}
console.log("Generation is complete for selected accounts. Next: listen to clips, install into the index, publish to R2, and run the remote audit.");
