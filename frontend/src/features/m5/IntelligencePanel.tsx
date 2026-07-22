import {useState} from 'react'
import {m3Api,type Investigation} from '../../api/m3'
import {useLanguage} from '../../components/ui'

const card='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'
const primaryBtn='inline-flex items-center justify-center rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60'
const inputClass='mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200'
const bandTone=(band:string)=>/HIGH|STRONG/i.test(band)?'bg-teal-600 text-white':/MEDIUM|MODERATE/i.test(band)?'bg-amber-500 text-white':'bg-slate-400 text-white'

function FactorBar({factor,contribution,explanation,scale}:{factor:string;contribution:number;explanation:string;scale:number}){
 const positive=contribution>=0
 const width=Math.max(6,Math.min(100,Math.round((Math.abs(contribution)/scale)*100)))
 return <li className="rounded-lg border border-slate-200 p-3"><div className="flex items-center justify-between gap-2 text-sm"><b className="capitalize">{factor.replaceAll('_',' ')}</b><span className={positive?'font-semibold text-teal-700':'font-semibold text-red-600'}>{positive?'+':''}{contribution}</span></div><div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100"><div className={`h-full rounded-full ${positive?'bg-teal-500':'bg-red-500'}`} style={{width:`${width}%`}}/></div><p className="mt-2 text-xs text-slate-600">{explanation}</p></li>
}

export function CaseIntelligence({investigation,caseId,candidateIds,onPrioritise}:{investigation:Investigation;caseId:string;candidateIds:string[];onPrioritise?:()=>void}){
 const {t}=useLanguage()
 const purpose=investigation.purpose
 const targets=Array.from(new Set(candidateIds.filter(id=>id&&id!==caseId)))
 const [target,setTarget]=useState(targets[0]||'')
 const [dna,setDna]=useState<any>(null)
 const [hypothesis,setHypothesis]=useState('These cases may involve the same operational group.')
 const [challenge,setChallenge]=useState<any>(null)
 const [actions,setActions]=useState<any>(null)
 const [busy,setBusy]=useState('')
 const [error,setError]=useState('')
 const run=async(label:string,fn:()=>Promise<any>,set:(x:any)=>void)=>{setBusy(label);setError('');try{const x=await fn();set(x)}catch(e){setError((e as Error).message)}finally{setBusy('')}}
 const dnaScale=dna?Math.max(1,...dna.factors.map((f:any)=>Math.abs(f.contribution))):1

 return <section className={`${card} border-teal-200`} aria-label="Case Intelligence">
  <p className="text-xs font-bold uppercase tracking-[.14em] text-teal-700">Discover · Verify · Prioritise</p>
  <h3 className="mt-1 text-xl font-semibold">{t('intel_title')}</h3>
  <p className="mt-1 text-sm text-slate-600">{t('intel_hint')}</p>

  <div className="mt-5 grid gap-4">
   {/* Case DNA */}
   <div className="rounded-xl border border-slate-200 p-4">
    <h4 className="text-base font-semibold text-navy-950">{t('dna_title')}</h4>
    <p className="mt-1 text-sm text-slate-600">{t('dna_hint')}</p>
    <div className="mt-3 flex flex-wrap items-end gap-2">
     <label className="text-sm font-medium text-slate-700">{t('dna_compare_with')}<select aria-label={t('dna_compare_with')} className={inputClass} value={target} onChange={e=>setTarget(e.target.value)}>{targets.length===0&&<option value="">—</option>}{targets.map(id=><option key={id} value={id}>{id}</option>)}</select></label>
     <button className={primaryBtn} disabled={!target||busy==='dna'} onClick={()=>void run('dna',()=>m3Api.dna(caseId,target,purpose),setDna)}>{busy==='dna'?t('dna_comparing'):t('dna_compare')}</button>
    </div>
    {dna&&<div className="mt-4">
     <div className="flex flex-wrap items-center gap-3"><span className="text-sm font-medium text-slate-700">{t('dna_similarity_index')}</span><span className={`rounded-full px-3 py-1 text-xs font-bold ${bandTone(dna.confidence_band)}`}>{dna.confidence_band}</span><span className="text-sm text-slate-500">{dna.score}/100 · {dna.score_version}</span></div>
     <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-teal-600" style={{width:`${dna.score}%`}}/></div>
     <h5 className="mt-4 text-sm font-semibold text-slate-700">{t('dna_contributing')}</h5>
     <ul className="mt-2 grid gap-2 sm:grid-cols-2">{dna.factors.map((f:any)=><FactorBar key={f.factor} factor={f.factor} contribution={f.contribution} explanation={f.explanation} scale={dnaScale}/>)}</ul>
     <div className="mt-3 grid gap-3 sm:grid-cols-2">
      <div><h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('dna_hard_links')}</h5>{dna.hard_links?.length?<div className="mt-1 flex flex-wrap gap-2">{dna.hard_links.map((link:any,i:number)=><span key={i} className="rounded-full bg-teal-50 px-2 py-1 text-xs text-teal-900">{Array.isArray(link)?`${link[0]}: ${link[1]}`:String(link)}</span>)}</div>:<p className="mt-1 text-xs text-slate-500">None</p>}</div>
      <div><h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('dna_unavailable')}</h5><div className="mt-1 flex flex-wrap gap-2">{(dna.feature_vector_summary?.unavailable||[]).map((item:string)=><span key={item} className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{item}</span>)}</div></div>
     </div>
     <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-900">{t('dna_disclaimer')}</p>
     <ul className="mt-2 list-disc pl-5 text-xs text-slate-500">{(dna.limitations||[]).map((l:string)=><li key={l}>{l}</li>)}</ul>
     <p className="mt-1 text-xs text-slate-400">{t('sources')}: {(dna.source_record_references||[]).join(', ')||'—'}</p>
    </div>}
   </div>

   {/* Hypothesis Challenge */}
   <div className="rounded-xl border border-slate-200 p-4">
    <h4 className="text-base font-semibold text-navy-950">{t('challenge_title')}</h4>
    <p className="mt-1 text-sm text-slate-600">{t('challenge_hint')}</p>
    <textarea aria-label="Hypothesis" className={`${inputClass} min-h-20`} value={hypothesis} onChange={e=>setHypothesis(e.target.value)} placeholder={t('challenge_placeholder')}/>
    <button className={`mt-2 ${primaryBtn}`} disabled={busy==='challenge'||!hypothesis.trim()} onClick={()=>void run('challenge',()=>m3Api.challenge(caseId,hypothesis,purpose),setChallenge)}>{busy==='challenge'?t('challenge_assessing'):t('challenge_assess')}</button>
    {challenge&&<div className="mt-4 grid gap-3 lg:grid-cols-2">
     <div className="rounded-lg border border-teal-200 bg-teal-50/50 p-3"><h5 className="text-xs font-semibold uppercase tracking-wide text-teal-800">{t('challenge_supporting')}</h5><ul className="mt-1 space-y-1 text-sm text-slate-700">{(challenge.supporting_evidence||[]).map((x:any,i:number)=><li key={i}>{x.explanation||x.factor||String(x)}</li>)||null}{(challenge.supporting_evidence||[]).length===0&&<li className="text-slate-400">None</li>}</ul></div>
     <div className="rounded-lg border border-red-200 bg-red-50/50 p-3"><h5 className="text-xs font-semibold uppercase tracking-wide text-red-700">{t('challenge_weakening')}</h5><ul className="mt-1 space-y-1 text-sm text-slate-700">{(challenge.contradicting_evidence||[]).map((x:any,i:number)=><li key={i}>{x.explanation||x.factor||String(x)}</li>)}{(challenge.contradicting_evidence||[]).length===0&&<li className="text-slate-400">None</li>}</ul></div>
     <div className="rounded-lg border border-slate-200 p-3"><h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('challenge_missing')}</h5><ul className="mt-1 space-y-1 text-sm text-slate-700">{(challenge.missing_evidence||[]).map((x:string,i:number)=><li key={i}>{x}</li>)}{(challenge.missing_evidence||[]).length===0&&<li className="text-slate-400">None</li>}</ul></div>
     <div className="rounded-lg border border-slate-200 p-3"><h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('challenge_alternatives')}</h5><ul className="mt-1 space-y-1 text-sm text-slate-700">{(challenge.alternative_explanations||[]).map((x:string,i:number)=><li key={i}>{x}</li>)}</ul></div>
     <div className="rounded-lg border border-slate-200 p-3 lg:col-span-2"><h5 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t('challenge_questions')}</h5><ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">{(challenge.verification_questions||[]).map((x:string,i:number)=><li key={i}>{x}</li>)}</ul></div>
    </div>}
   </div>

   {/* Action Impact Preview */}
   <div className="rounded-xl border border-slate-200 p-4">
    <h4 className="text-base font-semibold text-navy-950">{t('action_title')}</h4>
    <p className="mt-1 text-sm text-slate-600">{t('action_hint')}</p>
    <button className={`mt-2 ${primaryBtn}`} disabled={busy==='actions'} onClick={()=>void run('actions',()=>m3Api.actions(caseId,purpose),(x)=>{setActions(x);onPrioritise?.()})}>{busy==='actions'?t('action_previewing'):t('action_preview')}</button>
    {actions&&<div className="mt-4">
     <p className="rounded-lg bg-amber-50 p-3 text-xs font-medium text-amber-900">{t('action_preview_only')}</p>
     <ol className="mt-3 space-y-3">{(actions.actions||[]).map((a:any,i:number)=><li key={i} className="rounded-lg border border-slate-200 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-950 text-xs font-bold text-white">{i+1}</span><b>{a.title}</b></div><span className={`rounded-full px-2 py-0.5 text-xs font-bold ${bandTone(a.priority_band)}`}>{a.priority_band}</span></div><div className="mt-2"><div className="flex items-center justify-between text-xs text-slate-500"><span>{t('action_info_gain')}</span><span>{a.information_gain}/100</span></div><div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-teal-500" style={{width:`${a.information_gain}%`}}/></div></div><p className="mt-2 text-sm text-slate-700">{a.reason}</p><p className="mt-1 text-xs text-slate-500">{a.required_role_purpose} · {a.source_availability}{a.blockers?.length?` · Blockers: ${a.blockers.join(', ')}`:''}</p></li>)}</ol>
     <p className="mt-3 text-sm text-slate-600"><b>{t('action_why_order')}:</b> {actions.ranking_explanation}</p>
    </div>}
   </div>
  </div>
  {error&&<p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
 </section>
}
