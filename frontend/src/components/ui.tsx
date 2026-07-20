import {useEffect,useState,type ReactNode} from 'react'

export type JourneyStage='ASK'|'DISCOVER'|'VERIFY'|'PRIORITISE'|'REPORT'
const stages:Array<{id:JourneyStage;label:string;description:string}>=[
 {id:'ASK',label:'Ask',description:'Interpret your question'},
 {id:'DISCOVER',label:'Discover',description:'Review returned FIRs'},
 {id:'VERIFY',label:'Verify',description:'Check cited evidence'},
 {id:'PRIORITISE',label:'Prioritise',description:'Plan human review'},
 {id:'REPORT',label:'Report',description:'Create cited brief'},
]

export function JourneyStepper({current}:{current:JourneyStage}){
 const currentIndex=stages.findIndex(item=>item.id===current)
 return <ol className="grid gap-2 overflow-x-auto pb-1 sm:grid-cols-5" aria-label="Investigation journey">{stages.map((item,index)=>{const state=index<currentIndex?'Complete':index===currentIndex?'Current':'Available';return <li key={item.id} aria-current={state==='Current'?'step':undefined} className={state==='Current'?'min-w-36 rounded-xl border border-teal-700 bg-teal-700 p-3 text-white':state==='Complete'?'min-w-36 rounded-xl border border-teal-200 bg-teal-50 p-3 text-teal-950':'min-w-36 rounded-xl border border-slate-200 bg-white p-3 text-slate-600'}><div className="flex justify-between gap-2"><b className="text-xs uppercase tracking-wide">{item.label}</b><span className="text-[10px]">{state}</span></div><p className="mt-1 text-xs">{item.description}</p></li>})}</ol>
}

export function ApplicationShell({children}:{children:ReactNode}){
 const [online,setOnline]=useState(()=>navigator.onLine)
 useEffect(()=>{const up=()=>setOnline(true),down=()=>setOnline(false);window.addEventListener('online',up);window.addEventListener('offline',down);return()=>{window.removeEventListener('online',up);window.removeEventListener('offline',down)}},[])
 return <div className="min-h-screen bg-[#f4f7f8] text-slate-950"><a href="#main-content" className="sr-only z-50 rounded bg-white px-4 py-3 font-semibold text-navy-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-4">Skip to workspace</a><div role="note" className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-[11px] font-bold tracking-[0.12em] text-amber-950">SYNTHETIC DATATHON PROTOTYPE — NOT FOR OPERATIONAL USE</div><header className="border-b border-slate-800 bg-navy-950 text-white"><div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8"><div><p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-300">ANVAYA</p><h1 className="mt-1 text-lg font-semibold">Ask. Discover. Verify. Brief.</h1></div><div className="flex items-center gap-2"><span aria-live="polite" className={online?'rounded-full border border-teal-300/40 px-3 py-1 text-xs text-teal-100':'rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950'}>{online?'Online':'Offline — data access paused'}</span><span className="hidden rounded-full border border-teal-300/40 px-3 py-1 text-xs text-teal-100 sm:inline">Challenge 01 · Synthetic FIR</span></div></div></header>{!online&&<p role="status" className="border-b border-amber-300 bg-amber-50 px-5 py-3 text-center text-sm text-amber-950">Your typed question remains on screen, but ANVAYA will not retrieve, cache or change FIR data while offline. Reconnect and retry manually.</p>}<main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-5 py-7 outline-none sm:px-8 sm:py-9">{children}</main><footer className="mx-auto max-w-7xl px-5 pb-8 text-xs leading-5 text-slate-500 sm:px-8">No source, no factual claim. No verification, no confirmed connection. ANVAYA has no live KSP/CCTNS connection and makes no identity, guilt, risk or operational decision. Static app resources may be cached for resilience; FIR data and API responses are never stored offline.</footer></div>
}
