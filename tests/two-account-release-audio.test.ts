import {describe,expect,it} from "vitest";
import {execFileSync} from "node:child_process";

function plan(...args:string[]){
 const stdout=execFileSync(process.execPath,["scripts/record-release-two-accounts.mjs",...args],{
  cwd:process.cwd(),encoding:"utf8",env:{...process.env,ELEVENLABS_API_KEY_A:"",ELEVENLABS_API_KEY_B:""},
 });
 return JSON.parse(stdout);
}

describe("two ElevenLabs accounts, never billed during planning",()=>{
 it("recognizes completed release and plans zero additional credit use",()=>{
  const result=plan();
  expect(result.mode).toBe("DRY RUN");
  expect(result.releaseTargets).toBe(2219);
  expect(result.indexedAlready).toBe(2219);
  expect(result.pendingClips).toBe(0);
  expect(result.pendingCharacters).toBe(0);
  expect(result.accountA.selectedCharacters).toBeLessThanOrEqual(30000);
  expect(result.accountB.selectedCharacters).toBeLessThanOrEqual(8000);
  expect(result.accountA.selectedCharacters+result.accountB.selectedCharacters).toBe(0);
  expect(result.notYetAssigned.clips).toBe(0);
 });
 it("allows planning on one account without risking a paid request",()=>{
  const b=plan("--account","b");
  expect(b.mode).toBe("DRY RUN");
  expect(b.accountA.selectedClips).toBe(0);
  expect(b.accountB.selectedCharacters).toBeLessThanOrEqual(8000);
  expect(b.notYetAssigned.clips).toBe(0);
 });
});
