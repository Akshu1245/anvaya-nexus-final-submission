import {useState} from 'react'
import { InvestigationExperience } from './features/m4/InvestigationExperience'
import { ReportConsole } from './features/m6/ReportConsole'
import { DataReadinessPage } from './features/data-readiness/DataReadinessPage'
import {ApplicationShell,PrimaryNav,type ViewId} from './components/ui'

function Workspace() {
  const [view, setView] = useState<ViewId>('investigate')
  return (
    <>
      <PrimaryNav current={view} onSelect={setView} />
      {view === 'investigate' && <InvestigationExperience />}
      {view === 'reports' && <ReportConsole />}
      {view === 'data' && <DataReadinessPage />}
    </>
  )
}

export function App() {
  return <ApplicationShell><Workspace /></ApplicationShell>
}
