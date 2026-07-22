import {useEffect,useState} from 'react'
import {m3Api} from '../../api/m3'
import {useLanguage} from '../../components/ui'

type CheckResult={name:string;expectation:string;passed:boolean;observed:string}

const GOLDEN='Last three months alli Jayanagar hatra similar unresolved chain-snatching cases show maadi.'
const KANNADA='ಬಗೆಹರಿಯದ ಸರಗಳ್ಳತನ ಜಯನಗರ ತೋರಿಸಿ'
const PARA_A='Find unresolved chain snatching in Jayanagar in the last three months'
const PARA_B='Show unresolved chain-snatching cases at Jayanagar over the past three months'

export function BenchmarkPanel(){
 const {t}=useLanguage()
 const [authed,setAuthed]=useState<boolean|null>(null)
 const [results,setResults]=useState<CheckResult[]>([])
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 useEffect(()=>{void m3Api.session().then(()=>setAuthed(true)).catch(()=>setAuthed(false))},[])

 async function runQuery(iid:string,query:string){const prev=await m3Api.preview(iid,query);const base=prev.normalised_interpretation;const data=base.intent==='DISCOVER'?await m3Api.discover(iid,base):await m3Api.search(iid,base);return {ni:base,results:data.results||[]}}

 async function run(){
  setBusy(true);setError('');setResults([])
  const out:CheckResult[]=[]
  const push=(r:CheckResult)=>{out.push(r);setResults([...out])}
  try{
   const inv=await m3Api.createInvestigation({title:'Benchmark run',purpose:'Active Case Investigation',selected_sources:['CCTNS_REPLICA']})
   const purpose=inv.purpose

   const golden=await runQuery(inv.id,GOLDEN)
   const gf=golden.ni.filters
   push({name:'Code-mixed interpretation',expectation:'Kannada-English query parses to CHAIN_SNATCHING in JAYANAGAR',passed:gf.offence==='CHAIN_SNATCHING'&&gf.location==='JAYANAGAR',observed:`intent=${golden.ni.intent}, offence=${gf.offence}, location=${gf.location}, status=${gf.status}`})

   const kn=await m3Api.preview(inv.id,KANNADA);const kf=kn.normalised_interpretation.filters
   push({name:'Kannada interpretation',expectation:'Pure Kannada query parses offence + unresolved status',passed:kf.offence==='CHAIN_SNATCHING'&&kf.status==='UNRESOLVED',observed:`offence=${kf.offence}, status=${kf.status}, location=${kf.location}`})

   const withProv=golden.results.length>0&&golden.results.every((r:any)=>(r.source_record_references||[]).length>0)
   push({name:'Source-backed retrieval',expectation:'Every returned FIR carries at least one source record reference',passed:withProv,observed:`${golden.results.length} results; all with provenance: ${withProv}`})

   const syntheticOnly=golden.results.length>0&&golden.results.every((r:any)=>String(r.case_id||r.id).toUpperCase().startsWith('SYN'))
   push({name:'Synthetic-only guarantee',expectation:'No non-synthetic identifiers are ever returned',passed:syntheticOnly,observed:syntheticOnly?'All identifiers are SYN- prefixed synthetic records':'Non-synthetic identifier detected'})

   const a=await runQuery(inv.id,PARA_A),b=await runQuery(inv.id,PARA_B)
   const idsA=new Set(a.results.map((r:any)=>r.case_id||r.id));const idsB=b.results.map((r:any)=>r.case_id||r.id)
   const overlap=idsB.filter((id:string)=>idsA.has(id)).length
   const stable=a.results.length>0&&overlap===idsB.length&&idsA.size===idsB.length
   push({name:'Paraphrase stability',expectation:'Two different paraphrases return the same expected case set',passed:stable,observed:`A=${idsA.size} cases, B=${idsB.length} cases, overlap=${overlap}`})

   const dna=await m3Api.dna('SYN-CASE-0001','SYN-CASE-0002',purpose)
   const hasConflict=(dna.factors||[]).some((f:any)=>f.contribution<0)
   const rankingAid=(dna.limitations||[]).join(' ').toLowerCase().includes('ranking aid')
   push({name:'Explainable Case DNA',expectation:'Similarity is factor-broken-down, keeps conflicts, and is labelled a ranking aid (not guilt)',passed:(dna.factors||[]).length>0&&hasConflict&&rankingAid,observed:`${(dna.factors||[]).length} factors, conflict retained=${hasConflict}, band=${dna.confidence_band}`})

   const det=await m3Api.case360('SYN-CASE-0001',purpose);const assur=det.assurance||{}
   push({name:'Deterministic Record Assurance',expectation:'Case 360 exposes a versioned, deterministic assurance summary',passed:Boolean(assur.rule_version&&assur.summary),observed:`rule_version=${assur.rule_version||'—'}`})

   const home=await m3Api.home()
   const discloses=Array.isArray(home.degraded_sources)&&home.source_health?.some((s:any)=>s.status!=='Fresh')
   push({name:'Degraded-source disclosure',expectation:'Stale / unavailable sources are disclosed, never silently substituted',passed:Boolean(discloses),observed:`degraded_mode=${home.degraded_mode}, disclosed=${(home.degraded_sources||[]).join(', ')||'none'}`})
  }catch(e){setError((e as Error).message)}
  finally{setBusy(false)}
 }

 const passedCount=results.filter(r=>r.passed).length
 const allPass=results.length>0&&passedCount===results.length

 return <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm" aria-label="Benchmark">
  <p className="text-xs font-bold uppercase tracking-[.14em] text-teal-700">Evaluation</p>
  <h2 className="mt-1 text-2xl font-semibold">{t('bench_title')}</h2>
  <p className="mt-2 max-w-3xl text-sm text-slate-600">{t('bench_hint')}</p>

  {authed===false&&<p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">{t('bench_login_first')}</p>}

  <div className="mt-5 flex flex-wrap items-center gap-3">
   <button className="inline-flex items-center justify-center rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60" disabled={busy||authed!==true} onClick={()=>void run()}>{busy?t('bench_running'):t('bench_run')}</button>
   {results.length>0&&<span className={`rounded-full px-4 py-1.5 text-sm font-bold ${allPass?'bg-emerald-100 text-emerald-800':'bg-amber-100 text-amber-800'}`}>{passedCount}/{results.length} {t('bench_passed')}</span>}
  </div>

  {results.length>0&&<div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${allPass?'bg-emerald-500':'bg-teal-500'}`} style={{width:`${Math.round((passedCount/results.length)*100)}%`}}/></div>}

  <ul className="mt-5 grid gap-3">{results.map((r,i)=><li key={i} className={`rounded-xl border p-4 ${r.passed?'border-emerald-200 bg-emerald-50/40':'border-red-200 bg-red-50/40'}`}>
   <div className="flex items-start justify-between gap-3"><b className="text-sm">{r.name}</b><span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${r.passed?'bg-emerald-600 text-white':'bg-red-600 text-white'}`}>{r.passed?'PASS':'FAIL'}</span></div>
   <p className="mt-1 text-xs text-slate-600"><b>{t('bench_expectation')}:</b> {r.expectation}</p>
   <p className="mt-0.5 text-xs text-slate-500"><b>{t('bench_observed')}:</b> {r.observed}</p>
  </li>)}</ul>

  {error&&<p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
  <p className="mt-5 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">Synthetic data only. These checks demonstrate retrieval correctness, multilingual understanding, explainability and safety boundaries — never identity, guilt, risk or an operational decision.</p>
 </section>
}
