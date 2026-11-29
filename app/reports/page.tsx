"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {AppNav} from "@/components/nav/AppNav";
import {REPORT_KEY,type SentenceReport} from "@/components/sessions/ReportSentence";
export default function ReportPage(){
 const [reports,setReports]=useState<SentenceReport[]>([]);
 useEffect(()=>{const run=async()=>{try{const rows=JSON.parse(localStorage.getItem(REPORT_KEY)||"[]");setReports(Array.isArray(rows)?rows:[]);}catch{setReports([]);}};void run();},[]);
 function exportReports(){
   const blob=new Blob([JSON.stringify({version:1,reports},null,2)+"\n"],{type:"application/json"});
   const url=URL.createObjectURL(blob);
   const link=document.createElement("a");link.href=url;link.download="dutchtap-sentence-reports.json";link.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 return <main className="page-pad mx-auto flex min-h-dvh max-w-lg flex-col gap-5 px-5 pt-6">
  <Link href="/stats" className="text-sm font-bold text-muted">← Progress</Link>
  <h1 className="text-3xl font-bold">Reported sentences</h1>
  <p className="text-sm text-muted">Reports are stored in this browser, not sent anywhere. Export the file to review in GitHub or with your language teacher. Your report includes the exact card ID and sentence.</p>
  <p className="text-sm font-semibold">{reports.length} reports saved on this device</p>
  <button type="button" className="btn btn-primary" disabled={reports.length===0} onClick={exportReports}>Export reports as JSON</button>
  {reports.slice().reverse().map((report,i)=><div className="card-flat p-4" key={report.cardId+"-"+report.createdAt+"-"+i}>
    <span className="text-xs font-semibold text-muted">{report.cardId} · {report.createdAt.slice(0,10)}</span>
    <p lang="nl" className="mt-2 text-sm font-bold">{report.text}</p>
    <p className="mt-2 text-sm">{report.reason}</p>
  </div>)}
  <AppNav lang="nl"/>
 </main>;
}
