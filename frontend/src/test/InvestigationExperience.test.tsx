import {render,screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {Case360Workspace,FirRelationshipGraph,InvestigationExperience,RecordAssurancePanel,RelatedCasesPanel} from '../features/m4/InvestigationExperience'

it('renders the authenticated investigation entry point',()=>{
  render(<InvestigationExperience/>)
  expect(screen.getByRole('heading',{name:'Open ANVAYA demo'})).toBeInTheDocument()
  expect(screen.getByRole('button',{name:'Open public demo'})).toBeInTheDocument()
  expect(screen.getByText(/server-side source controls and case-data safeguards remain active/i)).toBeInTheDocument()
})

it('marks one private review role as selected and supports keyboard login submission',async()=>{
  const user=userEvent.setup()
  render(<InvestigationExperience/>)
  await user.click(screen.getByText('Role review login'))
  expect(screen.getByRole('button',{name:'Investigator'})).toHaveAttribute('aria-pressed','true')
  await user.click(screen.getByRole('button',{name:'Crime Analyst'}))
  expect(screen.getByRole('button',{name:'Crime Analyst'})).toHaveAttribute('aria-pressed','true')
  expect(screen.getByRole('button',{name:'Investigator'})).toHaveAttribute('aria-pressed','false')
})

it('renders factual Related Cases reasons without a Case DNA score',()=>{
  render(<RelatedCasesPanel onOpen={()=>undefined} data={{metadata:{limitations:'Stored factual relationships only; a connection does not imply guilt.'},related_cases:[{case_id:'SYN-CASE-0002',crime_number:'SYN-CR-002',case_number:'SYN-CN-002',registered_at:'2026-01-01',freshness_state:'Fresh',jurisdiction_state:'assigned_station',related_reasons:[{reason_type:'SHARED_ACCUSED',group:'Shared People',label:'Shared accused',factual_value:'***masked***',matched_record_id:'SYN-PER-01'}]}]}}/>)
  expect(screen.getByRole('region',{name:'Related Cases'})).toBeInTheDocument()
  expect(screen.getByText('Shared accused: ***masked***')).toBeInTheDocument()
  expect(screen.getByRole('button',{name:'Open Case 360'})).toBeInTheDocument()
  expect(screen.queryByText(/Case DNA|similarity score|risk score/i)).not.toBeInTheDocument()
})

it('renders the ordered dataset-focused FIR Case 360 sections without raw payloads',()=>{
  render(<Case360Workspace onPassport={()=>undefined} detail={{
    sections:[
      {id:'fir_summary',label:'FIR Summary'},{id:'incident',label:'Incident'},{id:'people',label:'People'},
      {id:'legal',label:'Acts & Sections'},{id:'classifications',label:'Classification'},
      {id:'organisation',label:'Police & Court'},{id:'arrests',label:'Arrest / Surrender'},
      {id:'chargesheets',label:'Chargesheet / Final Report'},{id:'evidence',label:'Evidence'},
      {id:'timeline',label:'Timeline'},{id:'sources',label:'Sources & Provenance'},{id:'data_quality',label:'Data Quality'},
    ],
    case:{id:'SYN-CASE-0001',crime_number:'SYN-CR-001',case_number:'SYN-CN-001',legacy_status:'OPEN',registered_at:'2026-01-01T00:00:00Z'},
    incident:{incident_from_at:'2026-01-01T00:00:00Z',brief_facts:'Synthetic factual summary.',latitude:null,longitude:null},
    people:{complainants:[],victims:[],accused:[]},legal_provisions:{associations:[]},classification:{},police_and_court:{},arrest_section:{events:[]},chargesheet_section:{records:[]},evidence_section:{records:[],forensic_events:[]},timeline:[],sources:[],data_quality:[],
  }}/>)
  expect(screen.getByRole('region',{name:'FIR Case 360'})).toBeInTheDocument()
  expect(screen.getAllByText('FIR Summary')).toHaveLength(2)
  expect(screen.getAllByText('Sources & Provenance')).toHaveLength(2)
  expect(screen.getByText(/No arrest or surrender recorded/i)).toBeInTheDocument()
  expect(screen.queryByText(/original_source_value|payload_json/i)).not.toBeInTheDocument()
})

it('renders Record Assurance summaries without a score or VERIFY primary label',()=>{
  render(<Case360Workspace onPassport={()=>undefined} detail={{case:{id:'SYN-CASE-0001'},incident:{},people:{complainants:[],victims:[],accused:[]},legal_provisions:{associations:[]},classification:{},police_and_court:{},arrest_section:{events:[]},chargesheet_section:{records:[]},evidence_section:{records:[],forensic_events:[]},timeline:[],sources:[],assurance:{rule_version:'fir-assurance-v1',summary:{BLOCKING:1,WARNING:2,OPEN:3}},data_quality:[{id:'FIR-ASSURE-1',severity:'BLOCKING',status:'OPEN',title:'Incident Start After End',factual_explanation:'Incident start is after incident end.',affected_record_type:'CASE',deterministic_rule_version:'fir-assurance-v1'}]}}/>)
  expect(screen.getByText(/Record Assurance/)).toBeInTheDocument()
  expect(screen.getByText(/BLOCKING: 1/)).toBeInTheDocument()
  expect(screen.queryByText(/risk score|VERIFY/i)).not.toBeInTheDocument()
})

it('filters Record Assurance findings with accessible controls',()=>{
  render(<RecordAssurancePanel canResolve onUpdate={()=>undefined} data={{rule_version:'fir-assurance-v1',summary:{WARNING:1,OPEN:1},findings:[{id:'FIR-1',severity:'WARNING',status:'OPEN',title:'Source stale',factual_explanation:'Source is stale.',affected_record_type:'CASE',deterministic_rule_version:'fir-assurance-v1'}]}}/> )
  expect(screen.getByRole('region',{name:'Record Assurance'})).toBeInTheDocument()
  expect(screen.getByLabelText('Assurance severity')).toBeInTheDocument()
  expect(screen.getByRole('button',{name:'Resolve finding'})).toBeInTheDocument()
})

it('renders the bounded FIR Relationship Graph with an accessible text fallback',()=>{
  render(<FirRelationshipGraph onOpen={()=>undefined} data={{graph:{base_case_id:'SYN-CASE-0001',truncated:false,disclaimer:'Factual records do not imply guilt, risk, identity, or recommendation.',nodes:[{id:'SYN-CASE-0001',type:'CASE',label:'SYN-CR-001',masked:false},{id:'SYN-PER-0001',type:'PERSON',label:'Masked person',masked:true}],edges:[{id:'edge-1',source:'SYN-CASE-0001',target:'SYN-PER-0001',relationship_type:'CASE_HAS_ACCUSED',freshness:'Fresh',projected:false,factual_basis:'Stored FIR record',source_system:'Synthetic CCTNS'}]},textual_fallback:['SYN-CASE-0001 — CASE_HAS_ACCUSED → SYN-PER-0001']}}/> )
  expect(screen.getByRole('region',{name:'FIR Relationship Graph'})).toBeInTheDocument()
  expect(screen.getByText('Layers')).toBeInTheDocument()
  expect(screen.getByText('CASE HAS ACCUSED')).toBeInTheDocument()
  expect(screen.getByText(/Text fallback/)).toBeInTheDocument()
  expect(screen.getByText(/Masked PERSON/)).toBeInTheDocument()
  expect(screen.queryByText(/Case DNA|similarity score|risk score/i)).not.toBeInTheDocument()
})
