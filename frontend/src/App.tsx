import {useState} from 'react'
import { InvestigationExperience } from './features/m4/InvestigationExperience'
import { ReportConsole } from './features/m6/ReportConsole'
import { DataReadinessPage } from './features/data-readiness/DataReadinessPage'
import { BenchmarkPanel } from './features/benchmark/BenchmarkPanel'
import {ApplicationShell,PrimaryNav,type ViewId} from './components/ui'

function Workspace() {
  const [view, setView] = useState<ViewId>('investigate')
  const [mounted, setMounted] = useState<Record<ViewId, boolean>>({investigate: true, reports: false, data: false, benchmark: false})
  const select = (next: ViewId) => { setView(next); setMounted(prev => ({...prev, [next]: true})) }
  return (
    <>
      <PrimaryNav current={view} onSelect={select} />
      <div className={view !== 'investigate' ? 'hidden' : undefined}><InvestigationExperience /></div>
      {mounted.reports && <div className={view !== 'reports' ? 'hidden' : undefined}><ReportConsole /></div>}
      {mounted.data && <div className={view !== 'data' ? 'hidden' : undefined}><DataReadinessPage /></div>}
      {mounted.benchmark && <div className={view !== 'benchmark' ? 'hidden' : undefined}><BenchmarkPanel /></div>}
    </>
  )
}

export function App() {
  return <ApplicationShell><Workspace /></ApplicationShell>
}
