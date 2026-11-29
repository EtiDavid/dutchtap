"use client";
import {useState} from "react";
export type SentenceReport={cardId:string;text:string;reason:string;createdAt:string};
export const REPORT_KEY="dutchtap:sentence-reports:v1";
export function ReportSentence({cardId,text}:{cardId:string;text:string}){
 const [open,setOpen]=useState(false);
 const [reason,setReason]=useState("");
 const [status,setStatus]=useState("");
 function save(){
  if(!reason.trim())return;
  try{
    const previous=JSON.parse(localStorage.getItem(REPORT_KEY)||"[]");
    const items:Array<SentenceReport>=Array.isArray(previous)?previous:[];
    items.push({cardId,text,reason:reason.trim(),createdAt:new Date().toISOString()});
    localStorage.setItem(REPORT_KEY,JSON.stringify(items));
    setStatus("Saved on this device. Export your reports from Progress when you want to share them.");
    setReason("");setOpen(false);
  }catch{setStatus("This browser could not save the report. Try again after checking storage settings.");}
 }
 return <div className="mt-4 rounded-xl border border-border p-3">
  <button className="text-sm font-semibold text-accent underline underline-offset-2" onClick={()=>setOpen(!open)} type="button"
    aria-expanded={open} aria-controls={"report-"+cardId.replace(/[^a-zA-Z0-9-]/g,"-")}>Flag a problem with this sentence</button>
  {open&&<div className="mt-3 flex flex-col gap-2" id={"report-"+cardId.replace(/[^a-zA-Z0-9-]/g,"-")}>
    <p className="text-sm text-muted">Incorrect Dutch, confusing meaning, wrong recording, or a more natural Flemish expression? Describe it here.</p>
    <label htmlFor={"reason-"+cardId.replace(/[^a-zA-Z0-9-]/g,"-")} className="text-sm font-semibold">What needs fixing?</label>
    <textarea id={"reason-"+cardId.replace(/[^a-zA-Z0-9-]/g,"-")} className="field min-h-24 p-3"
      value={reason} onChange={event=>setReason(event.target.value)} placeholder="The issue I noticed…" />
    <button type="button" className="btn btn-primary" onClick={save} disabled={!reason.trim()}>Save report</button>
  </div>}
  {status&&<p role="status" className="mt-2 text-xs text-muted">{status}</p>}
 </div>;
}
