import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'

export type Lang='en'|'kn'
export type JourneyStage='ASK'|'DISCOVER'|'VERIFY'|'PRIORITISE'|'REPORT'

const dictionary={
 en:{
  tagline:'Ask. Discover. Verify. Brief.',
  synthetic_banner:'SYNTHETIC DATATHON PROTOTYPE — NOT FOR OPERATIONAL USE',
  challenge_badge:'Challenge 01 · Synthetic FIR',
  online:'Online',
  offline:'Offline — data access paused',
  offline_note:'Your typed question remains on screen, but ANVAYA will not retrieve, cache or change FIR data while offline. Reconnect and retry manually.',
  skip:'Skip to workspace',
  footer:'No source, no factual claim. No verification, no confirmed connection. ANVAYA has no live KSP/CCTNS connection and makes no identity, guilt, risk or operational decision. Static app resources may be cached for resilience; FIR data and API responses are never stored offline.',
  journey_aria:'Investigation journey',
  state_complete:'Done',
  state_current:'Now',
  state_upcoming:'Next',
  stage_ASK:'Ask',stage_DISCOVER:'Discover',stage_VERIFY:'Verify',stage_PRIORITISE:'Prioritise',stage_REPORT:'Report',
  stage_ASK_d:'Interpret your question',stage_DISCOVER_d:'Review returned FIRs',stage_VERIFY_d:'Check cited evidence',stage_PRIORITISE_d:'Plan human review',stage_REPORT_d:'Create cited brief',
  // Landing
  landing_kicker:'Synthetic evaluation environment',
  landing_title:'Open ANVAYA demo',
  landing_lead:'For the Catalyst submission deployment, the organiser-facing demo can open a short-lived Investigator session without revealing a password. All server-side source controls and case-data safeguards remain active.',
  open_public_demo:'Open public demo',
  opening_demo:'Opening demo…',
  role_review_login:'Role review login',
  role_review_hint:'Use this only in a private reviewer deployment where public-demo mode is disabled.',
  demo_password:'Demo password',
  login:'Login',
  signing_in:'Signing in…',
  feature_title:'Evidence-first, explainable by design',
  feature_1:'Editable query preview before any search runs',
  feature_2:'Server-enforced policy, purpose and masking',
  feature_3:'Cited Case 360 briefs with full provenance',
  feature_4:'Deterministic Record Assurance checks',
  // Home
  investigation_home:'Investigation Home',
  logout:'Logout',
  pattern_scope:'Pattern scope',
  degraded_mode:'Degraded mode',
  degraded_tail:'Results remain limited to authorised available sources.',
  recent_investigations:'Recent investigations',
  no_recent:'No investigations yet. Select a source below and create your first one.',
  create_investigation:'Create investigation',
  creating:'Creating…',
  choose_sources:'Choose one or more authorised synthetic sources to begin.',
  // Workspace
  back_to_home:'Back to home',
  source_control_centre:'Source Control Centre',
  presets:'Quick presets',
  save_source_selection:'Save source selection',
  investigation_workspace:'Investigation Workspace',
  examples:'Examples',
  query_placeholder:'English, ಕನ್ನಡ, or Kannada-English code-mixed query',
  preview_query:'Preview query',
  previewing:'Previewing…',
  query_history:'Query history',
  follow_up_placeholder:'Refine the authorised FIR result scope.',
  preview_follow_up:'Preview follow-up',
  // Interpretation
  interpretation:'Interpretation',
  interpretation_hint:'This is how ANVAYA understood your question. Review or edit it before running the search.',
  confirmation_required:'Confirmation required — please review the highlighted fields',
  intent:'Intent',offence:'Offence',location:'Location',status:'Status',date_from:'Date from',date_to:'Date to',
  confidence:'Confidence',
  protected_identifiers:'Protected identifiers',
  none:'None',
  advanced_filters:'Advanced structured FIR filters',
  advanced_hint:'Optional. Add exact identifiers or codes to narrow the authorised search.',
  search_fir:'Search FIR records',
  searching:'Searching…',
  // Results
  fir_search_results:'FIR Search Results',
  no_results_yet:'No FIR results yet. Preview a question above, then run the authorised search.',
  no_results_match:'No FIR records matched the authorised query and selected sources.',
  registered:'Registered',
  complainant:'Complainant',
  accused:'Accused',
  open_case_360:'Open Case 360',
  find_related:'Find Related Cases',
  open_fir_graph:'Open FIR Graph',
  source:'Source',
  masked:'Masked / access-limited',
  full_permitted:'Full permitted detail',
  language:'Language',
  nav_investigate:'Investigate',
  nav_reports:'Reports & Review',
  nav_data:'Data Import',
  intel_title:'Case Intelligence',
  intel_hint:'Explainable, deterministic decision support. Similarity is a transparent ranking aid — never identity, guilt, risk or an automatic action.',
  dna_title:'Case DNA — Discover deeper',
  dna_hint:'Compare the open case against a candidate using explainable behavioural and identifier factors.',
  dna_compare_with:'Compare with',
  dna_compare:'Compare Case DNA',
  dna_comparing:'Comparing…',
  dna_similarity_index:'Similarity index',
  dna_contributing:'Contributing factors',
  dna_hard_links:'Hard identifier links',
  dna_unavailable:'Unavailable features',
  dna_disclaimer:'Transparent ranking aid only. This does NOT claim the same person committed both cases, nor any guilt, identity or risk.',
  challenge_title:'Hypothesis Challenge — Verify',
  challenge_hint:'Test an investigative hypothesis against supporting, weakening, missing and alternative explanations.',
  challenge_placeholder:'Enter an investigative hypothesis to assess.',
  challenge_assess:'Assess hypothesis',
  challenge_assessing:'Assessing…',
  challenge_supporting:'Supporting',
  challenge_weakening:'Weakening / conflicting',
  challenge_missing:'Missing evidence',
  challenge_alternatives:'Alternative explanations',
  challenge_questions:'Verification questions',
  action_title:'Action Impact Preview — Prioritise',
  action_hint:'See which authorised verification step resolves the most material gap first.',
  action_preview:'Preview verification actions',
  action_previewing:'Preparing…',
  action_preview_only:'Preview only — no action is executed. These are suggested authorised verification steps for a human to decide.',
  action_info_gain:'Information gain',
  action_why_order:'Why this order',
  limitations:'Limitations',
  sources:'Source references',
  guided_demo:'Guided demo',
  guided_running:'Guided demo',
  graph_diagram:'Relationship diagram',
  nav_benchmark:'Benchmark',
  bench_title:'Evaluation & Definition of Done',
  bench_hint:'Runs the golden synthetic benchmark live against the backend to prove retrieval, multilingual interpretation, explainability and safety boundaries. No real data is used.',
  bench_run:'Run all checks',
  bench_running:'Running checks…',
  bench_login_first:'Log in on the Investigate tab first, then return here to run the live benchmark.',
  bench_passed:'passed',
  bench_expectation:'Expectation',
  bench_observed:'Observed',
 },
 kn:{
  tagline:'ಕೇಳಿ. ಅನ್ವೇಷಿಸಿ. ಪರಿಶೀಲಿಸಿ. ಸಂಕ್ಷೇಪಿಸಿ.',
  synthetic_banner:'ಕೃತಕ ಡೇಟಾಥಾನ್ ಮಾದರಿ — ಕಾರ್ಯಾಚರಣೆ ಬಳಕೆಗಲ್ಲ',
  challenge_badge:'ಸವಾಲು 01 · ಕೃತಕ FIR',
  online:'ಆನ್‌ಲೈನ್',
  offline:'ಆಫ್‌ಲೈನ್ — ಡೇಟಾ ಪ್ರವೇಶ ವಿರಾಮ',
  offline_note:'ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಪರದೆಯಲ್ಲಿ ಉಳಿಯುತ್ತದೆ, ಆದರೆ ಆಫ್‌ಲೈನ್ ಇರುವಾಗ ANVAYA FIR ಡೇಟಾವನ್ನು ಪಡೆಯುವುದಿಲ್ಲ ಅಥವಾ ಬದಲಾಯಿಸುವುದಿಲ್ಲ. ಮರುಸಂಪರ್ಕಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  skip:'ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಹೋಗಿ',
  footer:'ಮೂಲವಿಲ್ಲದೆ ಯಾವುದೇ ವಾಸ್ತವಿಕ ಹಕ್ಕಿಲ್ಲ. ಪರಿಶೀಲನೆ ಇಲ್ಲದೆ ಖಚಿತ ಸಂಬಂಧವಿಲ್ಲ. ANVAYA ಗೆ ನೇರ KSP/CCTNS ಸಂಪರ್ಕವಿಲ್ಲ ಮತ್ತು ಗುರುತು, ಅಪರಾಧ, ಅಪಾಯ ಅಥವಾ ಕಾರ್ಯಾಚರಣೆ ನಿರ್ಧಾರ ಮಾಡುವುದಿಲ್ಲ. FIR ಡೇಟಾ ಎಂದಿಗೂ ಆಫ್‌ಲೈನ್ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ.',
  journey_aria:'ತನಿಖೆ ಪಯಣ',
  state_complete:'ಮುಗಿದಿದೆ',
  state_current:'ಈಗ',
  state_upcoming:'ಮುಂದೆ',
  stage_ASK:'ಕೇಳಿ',stage_DISCOVER:'ಅನ್ವೇಷಿಸಿ',stage_VERIFY:'ಪರಿಶೀಲಿಸಿ',stage_PRIORITISE:'ಆದ್ಯತೆ',stage_REPORT:'ವರದಿ',
  stage_ASK_d:'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಅರ್ಥೈಸಿ',stage_DISCOVER_d:'ಮರಳಿದ FIR ಗಳನ್ನು ನೋಡಿ',stage_VERIFY_d:'ಉಲ್ಲೇಖಿತ ಸಾಕ್ಷ್ಯ ಪರಿಶೀಲಿಸಿ',stage_PRIORITISE_d:'ಮಾನವ ವಿಮರ್ಶೆ ಯೋಜಿಸಿ',stage_REPORT_d:'ಉಲ್ಲೇಖಿತ ಸಂಕ್ಷೇಪ ರಚಿಸಿ',
  landing_kicker:'ಕೃತಕ ಮೌಲ್ಯಮಾಪನ ಪರಿಸರ',
  landing_title:'ANVAYA ಡೆಮೊ ತೆರೆಯಿರಿ',
  landing_lead:'Catalyst ನಿಯೋಜನೆಗಾಗಿ, ಆಯೋಜಕರ ಡೆಮೊ ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸದೆ ಅಲ್ಪಾವಧಿ ತನಿಖಾಧಿಕಾರಿ ಅವಧಿಯನ್ನು ತೆರೆಯಬಹುದು. ಎಲ್ಲಾ ಸರ್ವರ್-ಬದಿ ನಿಯಂತ್ರಣಗಳು ಸಕ್ರಿಯವಾಗಿರುತ್ತವೆ.',
  open_public_demo:'ಸಾರ್ವಜನಿಕ ಡೆಮೊ ತೆರೆಯಿರಿ',
  opening_demo:'ಡೆಮೊ ತೆರೆಯುತ್ತಿದೆ…',
  role_review_login:'ಪಾತ್ರ ವಿಮರ್ಶೆ ಲಾಗಿನ್',
  role_review_hint:'ಸಾರ್ವಜನಿಕ ಡೆಮೊ ನಿಷ್ಕ್ರಿಯವಾಗಿರುವ ಖಾಸಗಿ ವಿಮರ್ಶಕ ನಿಯೋಜನೆಯಲ್ಲಿ ಮಾತ್ರ ಬಳಸಿ.',
  demo_password:'ಡೆಮೊ ಪಾಸ್‌ವರ್ಡ್',
  login:'ಲಾಗಿನ್',
  signing_in:'ಪ್ರವೇಶಿಸುತ್ತಿದೆ…',
  feature_title:'ಸಾಕ್ಷ್ಯ-ಮೊದಲ, ವಿವರಣಾತ್ಮಕ ವಿನ್ಯಾಸ',
  feature_1:'ಹುಡುಕುವ ಮೊದಲು ತಿದ್ದಬಹುದಾದ ಪ್ರಶ್ನೆ ಮುನ್ನೋಟ',
  feature_2:'ಸರ್ವರ್ ಜಾರಿಗೊಳಿಸಿದ ನೀತಿ, ಉದ್ದೇಶ ಮತ್ತು ಮರೆಮಾಚುವಿಕೆ',
  feature_3:'ಪೂರ್ಣ ಮೂಲಾಧಾರದೊಂದಿಗೆ ಉಲ್ಲೇಖಿತ ಕೇಸ್ 360 ಸಂಕ್ಷೇಪ',
  feature_4:'ನಿರ್ಣಾಯಕ ದಾಖಲೆ ಭರವಸೆ ಪರಿಶೀಲನೆಗಳು',
  investigation_home:'ತನಿಖೆ ಮುಖಪುಟ',
  logout:'ಲಾಗ್ ಔಟ್',
  pattern_scope:'ಮಾದರಿ ವ್ಯಾಪ್ತಿ',
  degraded_mode:'ಕುಂಠಿತ ಸ್ಥಿತಿ',
  degraded_tail:'ಫಲಿತಾಂಶಗಳು ಅಧಿಕೃತ ಲಭ್ಯ ಮೂಲಗಳಿಗೆ ಸೀಮಿತವಾಗಿರುತ್ತವೆ.',
  recent_investigations:'ಇತ್ತೀಚಿನ ತನಿಖೆಗಳು',
  no_recent:'ಇನ್ನೂ ತನಿಖೆಗಳಿಲ್ಲ. ಕೆಳಗೆ ಒಂದು ಮೂಲ ಆಯ್ಕೆಮಾಡಿ ಮೊದಲನೆಯದನ್ನು ರಚಿಸಿ.',
  create_investigation:'ತನಿಖೆ ರಚಿಸಿ',
  creating:'ರಚಿಸುತ್ತಿದೆ…',
  choose_sources:'ಪ್ರಾರಂಭಿಸಲು ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಅಧಿಕೃತ ಕೃತಕ ಮೂಲಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
  back_to_home:'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
  source_control_centre:'ಮೂಲ ನಿಯಂತ್ರಣ ಕೇಂದ್ರ',
  presets:'ತ್ವರಿತ ಸೆಟ್‌ಗಳು',
  save_source_selection:'ಮೂಲ ಆಯ್ಕೆ ಉಳಿಸಿ',
  investigation_workspace:'ತನಿಖಾ ಕಾರ್ಯಸ್ಥಳ',
  examples:'ಉದಾಹರಣೆಗಳು',
  query_placeholder:'ಇಂಗ್ಲಿಷ್, ಕನ್ನಡ ಅಥವಾ ಕನ್ನಡ-ಇಂಗ್ಲಿಷ್ ಮಿಶ್ರ ಪ್ರಶ್ನೆ',
  preview_query:'ಪ್ರಶ್ನೆ ಮುನ್ನೋಟ',
  previewing:'ಮುನ್ನೋಟ…',
  query_history:'ಪ್ರಶ್ನೆ ಇತಿಹಾಸ',
  follow_up_placeholder:'ಅಧಿಕೃತ FIR ಫಲಿತಾಂಶ ವ್ಯಾಪ್ತಿಯನ್ನು ಪರಿಷ್ಕರಿಸಿ.',
  preview_follow_up:'ಅನುಸರಣೆ ಮುನ್ನೋಟ',
  interpretation:'ವ್ಯಾಖ್ಯಾನ',
  interpretation_hint:'ANVAYA ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಹೀಗೆ ಅರ್ಥಮಾಡಿಕೊಂಡಿದೆ. ಹುಡುಕುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ತಿದ್ದಿ.',
  confirmation_required:'ದೃಢೀಕರಣ ಅಗತ್ಯ — ಹೈಲೈಟ್ ಮಾಡಿದ ಕ್ಷೇತ್ರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
  intent:'ಉದ್ದೇಶ',offence:'ಅಪರಾಧ',location:'ಸ್ಥಳ',status:'ಸ್ಥಿತಿ',date_from:'ದಿನಾಂಕ ಇಂದ',date_to:'ದಿನಾಂಕ ವರೆಗೆ',
  confidence:'ವಿಶ್ವಾಸ',
  protected_identifiers:'ಸಂರಕ್ಷಿತ ಗುರುತುಗಳು',
  none:'ಯಾವುದೂ ಇಲ್ಲ',
  advanced_filters:'ಸುಧಾರಿತ ರಚನಾತ್ಮಕ FIR ಫಿಲ್ಟರ್‌ಗಳು',
  advanced_hint:'ಐಚ್ಛಿಕ. ಅಧಿಕೃತ ಹುಡುಕಾಟವನ್ನು ಸಂಕುಚಿಸಲು ನಿಖರ ಗುರುತು ಅಥವಾ ಸಂಕೇತಗಳನ್ನು ಸೇರಿಸಿ.',
  search_fir:'FIR ದಾಖಲೆಗಳನ್ನು ಹುಡುಕಿ',
  searching:'ಹುಡುಕುತ್ತಿದೆ…',
  fir_search_results:'FIR ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು',
  no_results_yet:'ಇನ್ನೂ FIR ಫಲಿತಾಂಶಗಳಿಲ್ಲ. ಮೇಲೆ ಪ್ರಶ್ನೆ ಮುನ್ನೋಟ ಮಾಡಿ, ನಂತರ ಹುಡುಕಿ.',
  no_results_match:'ಅಧಿಕೃತ ಪ್ರಶ್ನೆ ಮತ್ತು ಆಯ್ದ ಮೂಲಗಳಿಗೆ ಯಾವುದೇ FIR ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ.',
  registered:'ನೋಂದಣಿ',
  complainant:'ದೂರುದಾರ',
  accused:'ಆರೋಪಿ',
  open_case_360:'ಕೇಸ್ 360 ತೆರೆಯಿರಿ',
  find_related:'ಸಂಬಂಧಿತ ಕೇಸ್‌ಗಳು',
  open_fir_graph:'FIR ಗ್ರಾಫ್ ತೆರೆಯಿರಿ',
  source:'ಮೂಲ',
  masked:'ಮರೆಮಾಚಲಾಗಿದೆ / ಪ್ರವೇಶ ಸೀಮಿತ',
  full_permitted:'ಪೂರ್ಣ ಅನುಮತಿ ವಿವರ',
  language:'ಭಾಷೆ',
  nav_investigate:'ತನಿಖೆ',
  nav_reports:'ವರದಿ ಮತ್ತು ವಿಮರ್ಶೆ',
  nav_data:'ಡೇಟಾ ಆಮದು',
  intel_title:'ಕೇಸ್ ಇಂಟೆಲಿಜೆನ್ಸ್',
  intel_hint:'ವಿವರಣಾತ್ಮಕ, ನಿರ್ಣಾಯಕ ನಿರ್ಧಾರ ಬೆಂಬಲ. ಹೋಲಿಕೆ ಒಂದು ಪಾರದರ್ಶಕ ಶ್ರೇಣೀಕರಣ ಸಹಾಯಕ ಮಾತ್ರ — ಗುರುತು, ಅಪರಾಧ, ಅಪಾಯ ಅಥವಾ ಸ್ವಯಂಚಾಲಿತ ಕ್ರಮವಲ್ಲ.',
  dna_title:'ಕೇಸ್ DNA — ಆಳವಾಗಿ ಅನ್ವೇಷಿಸಿ',
  dna_hint:'ವಿವರಣಾತ್ಮಕ ವರ್ತನೆ ಮತ್ತು ಗುರುತಿನ ಅಂಶಗಳಿಂದ ತೆರೆದ ಕೇಸ್ ಅನ್ನು ಅಭ್ಯರ್ಥಿಯೊಂದಿಗೆ ಹೋಲಿಸಿ.',
  dna_compare_with:'ಇದರೊಂದಿಗೆ ಹೋಲಿಸಿ',
  dna_compare:'ಕೇಸ್ DNA ಹೋಲಿಸಿ',
  dna_comparing:'ಹೋಲಿಸುತ್ತಿದೆ…',
  dna_similarity_index:'ಹೋಲಿಕೆ ಸೂಚ್ಯಂಕ',
  dna_contributing:'ಕೊಡುಗೆ ನೀಡುವ ಅಂಶಗಳು',
  dna_hard_links:'ದೃಢ ಗುರುತಿನ ಕೊಂಡಿಗಳು',
  dna_unavailable:'ಲಭ್ಯವಿಲ್ಲದ ಲಕ್ಷಣಗಳು',
  dna_disclaimer:'ಪಾರದರ್ಶಕ ಶ್ರೇಣೀಕರಣ ಸಹಾಯಕ ಮಾತ್ರ. ಇದು ಒಂದೇ ವ್ಯಕ್ತಿ ಎರಡೂ ಕೇಸ್ ಮಾಡಿದ್ದಾರೆ ಎಂದು ಹೇಳುವುದಿಲ್ಲ, ಅಪರಾಧ/ಗುರುತು/ಅಪಾಯವನ್ನೂ ಹೇಳುವುದಿಲ್ಲ.',
  challenge_title:'ಊಹೆ ಪರೀಕ್ಷೆ — ಪರಿಶೀಲಿಸಿ',
  challenge_hint:'ಬೆಂಬಲ, ದುರ್ಬಲಗೊಳಿಸುವ, ಕಾಣೆಯಾದ ಮತ್ತು ಪರ್ಯಾಯ ವಿವರಣೆಗಳ ವಿರುದ್ಧ ತನಿಖಾ ಊಹೆಯನ್ನು ಪರೀಕ್ಷಿಸಿ.',
  challenge_placeholder:'ಪರೀಕ್ಷಿಸಲು ತನಿಖಾ ಊಹೆಯನ್ನು ನಮೂದಿಸಿ.',
  challenge_assess:'ಊಹೆಯನ್ನು ಮೌಲ್ಯಮಾಪಿಸಿ',
  challenge_assessing:'ಮೌಲ್ಯಮಾಪನ…',
  challenge_supporting:'ಬೆಂಬಲ',
  challenge_weakening:'ದುರ್ಬಲ / ವಿರೋಧಾತ್ಮಕ',
  challenge_missing:'ಕಾಣೆಯಾದ ಸಾಕ್ಷ್ಯ',
  challenge_alternatives:'ಪರ್ಯಾಯ ವಿವರಣೆಗಳು',
  challenge_questions:'ಪರಿಶೀಲನಾ ಪ್ರಶ್ನೆಗಳು',
  action_title:'ಕ್ರಮ ಪರಿಣಾಮ ಮುನ್ನೋಟ — ಆದ್ಯತೆ',
  action_hint:'ಯಾವ ಅಧಿಕೃತ ಪರಿಶೀಲನಾ ಹಂತವು ಅತ್ಯಂತ ಮುಖ್ಯ ಅಂತರವನ್ನು ಮೊದಲು ಪರಿಹರಿಸುತ್ತದೆ ಎಂದು ನೋಡಿ.',
  action_preview:'ಪರಿಶೀಲನಾ ಕ್ರಮಗಳ ಮುನ್ನೋಟ',
  action_previewing:'ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ…',
  action_preview_only:'ಮುನ್ನೋಟ ಮಾತ್ರ — ಯಾವುದೇ ಕ್ರಮ ಕಾರ್ಯಗತವಾಗುವುದಿಲ್ಲ. ಇವು ಮಾನವ ನಿರ್ಧಾರಕ್ಕಾಗಿ ಸೂಚಿಸಲಾದ ಅಧಿಕೃತ ಪರಿಶೀಲನಾ ಹಂತಗಳು.',
  action_info_gain:'ಮಾಹಿತಿ ಲಾಭ',
  action_why_order:'ಈ ಕ್ರಮ ಏಕೆ',
  limitations:'ಮಿತಿಗಳು',
  sources:'ಮೂಲ ಉಲ್ಲೇಖಗಳು',
  guided_demo:'ಮಾರ್ಗದರ್ಶಿ ಡೆಮೊ',
  guided_running:'ಮಾರ್ಗದರ್ಶಿ ಡೆಮೊ',
  graph_diagram:'ಸಂಬಂಧ ರೇಖಾಚಿತ್ರ',
  nav_benchmark:'ಬೆಂಚ್‌ಮಾರ್ಕ್',
  bench_title:'ಮೌಲ್ಯಮಾಪನ ಮತ್ತು ಡೆಫಿನಿಷನ್ ಆಫ್ ಡನ್',
  bench_hint:'ಹಿಂಪಡೆಯುವಿಕೆ, ಬಹುಭಾಷಾ ವ್ಯಾಖ್ಯಾನ, ವಿವರಣಾತ್ಮಕತೆ ಮತ್ತು ಸುರಕ್ಷತಾ ಗಡಿಗಳನ್ನು ಸಾಬೀತುಪಡಿಸಲು ಗೋಲ್ಡನ್ ಕೃತಕ ಬೆಂಚ್‌ಮಾರ್ಕ್ ಅನ್ನು ನೇರವಾಗಿ ಚಲಾಯಿಸುತ್ತದೆ. ನೈಜ ಡೇಟಾ ಬಳಸುವುದಿಲ್ಲ.',
  bench_run:'ಎಲ್ಲಾ ಪರಿಶೀಲನೆಗಳನ್ನು ಚಲಾಯಿಸಿ',
  bench_running:'ಪರಿಶೀಲನೆಗಳು ನಡೆಯುತ್ತಿವೆ…',
  bench_login_first:'ಮೊದಲು Investigate ಟ್ಯಾಬ್‌ನಲ್ಲಿ ಲಾಗಿನ್ ಆಗಿ, ನಂತರ ಇಲ್ಲಿ ಬೆಂಚ್‌ಮಾರ್ಕ್ ಚಲಾಯಿಸಿ.',
  bench_passed:'ಉತ್ತೀರ್ಣ',
  bench_expectation:'ನಿರೀಕ್ಷೆ',
  bench_observed:'ಗಮನಿಸಲಾಗಿದೆ',
 },
} as const

export type TranslationKey=keyof typeof dictionary['en']

type LanguageContextValue={lang:Lang;setLang:(lang:Lang)=>void;t:(key:TranslationKey)=>string}
const LanguageContext=createContext<LanguageContextValue>({lang:'en',setLang:()=>undefined,t:(key)=>dictionary.en[key]})
export const useLanguage=()=>useContext(LanguageContext)

export function LanguageProvider({children}:{children:ReactNode}){
 const [lang,setLang]=useState<Lang>('en')
 const t=(key:TranslationKey)=>dictionary[lang][key]??dictionary.en[key]
 return <LanguageContext.Provider value={{lang,setLang,t}}>{children}</LanguageContext.Provider>
}

export function LanguageToggle(){
 const {lang,setLang,t}=useLanguage()
 const options:Array<{id:Lang;label:string}>=[{id:'en',label:'EN'},{id:'kn',label:'ಕನ್ನಡ'}]
 return <div className="flex items-center gap-1 rounded-full border border-teal-300/40 bg-white/5 p-0.5" role="group" aria-label={t('language')}>
  {options.map(option=><button key={option.id} type="button" aria-pressed={lang===option.id} onClick={()=>setLang(option.id)} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${lang===option.id?'bg-teal-500 text-white':'text-teal-100 hover:bg-white/10'}`}>{option.label}</button>)}
 </div>
}

export type ViewId='investigate'|'reports'|'data'|'benchmark'

export function PrimaryNav({current,onSelect}:{current:ViewId;onSelect:(view:ViewId)=>void}){
 const {t}=useLanguage()
 const items:Array<{id:ViewId;key:TranslationKey}>=[{id:'investigate',key:'nav_investigate'},{id:'reports',key:'nav_reports'},{id:'data',key:'nav_data'},{id:'benchmark',key:'nav_benchmark'}]
 return <nav className="mb-6 flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm" aria-label="Primary">{items.map(item=><button key={item.id} type="button" aria-current={current===item.id?'page':undefined} onClick={()=>onSelect(item.id)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${current===item.id?'bg-navy-950 text-white':'text-slate-600 hover:bg-slate-100'}`}>{t(item.key)}</button>)}</nav>
}

const stageOrder:JourneyStage[]=['ASK','DISCOVER','VERIFY','PRIORITISE','REPORT']

export function JourneyStepper({current}:{current:JourneyStage}){
 const {t}=useLanguage()
 const currentIndex=stageOrder.findIndex(item=>item===current)
 return <ol className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-2" aria-label={t('journey_aria')}>{stageOrder.map((stage,index)=>{
  const state=index<currentIndex?'complete':index===currentIndex?'current':'upcoming'
  const tone=state==='current'?'border-teal-600 bg-teal-600 text-white shadow-sm':state==='complete'?'border-teal-200 bg-teal-50 text-teal-900':'border-slate-200 bg-white text-slate-500'
  const badge=state==='current'?'bg-white/20 text-white':state==='complete'?'bg-teal-600 text-white':'bg-slate-100 text-slate-500'
  const stateLabel=state==='complete'?t('state_complete'):state==='current'?t('state_current'):t('state_upcoming')
  return <li key={stage} aria-current={state==='current'?'step':undefined} className={`flex flex-1 items-center gap-3 rounded-xl border p-3 ${tone}`}>
   <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${badge}`}>{state==='complete'?'✓':index+1}</span>
   <span className="min-w-0"><span className="flex items-center gap-2"><b className="truncate text-xs font-semibold uppercase tracking-wide">{t(`stage_${stage}` as TranslationKey)}</b><span className="text-[10px] opacity-80">{stateLabel}</span></span><span className="mt-0.5 block truncate text-xs opacity-90">{t(`stage_${stage}_d` as TranslationKey)}</span></span>
  </li>
 })}</ol>
}

function ShellChrome({children}:{children:ReactNode}){
 const {t}=useLanguage()
 const [online,setOnline]=useState(()=>navigator.onLine)
 useEffect(()=>{const up=()=>setOnline(true),down=()=>setOnline(false);window.addEventListener('online',up);window.addEventListener('offline',down);return()=>{window.removeEventListener('online',up);window.removeEventListener('offline',down)}},[])
 return <div className="min-h-screen bg-[#eef2f4] text-slate-950">
  <a href="#main-content" className="sr-only z-50 rounded bg-white px-4 py-3 font-semibold text-navy-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-4">{t('skip')}</a>
  <div role="note" className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-[11px] font-bold tracking-[0.12em] text-amber-950">{t('synthetic_banner')}</div>
  <header className="border-b border-navy-800 bg-navy-950 text-white">
   <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
    <div className="flex items-center gap-3">
     <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-lg font-black tracking-tight">A</span>
     <div><p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-300">ANVAYA</p><h1 className="mt-0.5 text-lg font-semibold leading-tight">{t('tagline')}</h1></div>
    </div>
    <div className="flex items-center gap-2">
     <LanguageToggle/>
     <span aria-live="polite" className={online?'rounded-full border border-teal-300/40 px-3 py-1 text-xs text-teal-100':'rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950'}>{online?t('online'):t('offline')}</span>
     <span className="hidden rounded-full border border-teal-300/40 px-3 py-1 text-xs text-teal-100 md:inline">{t('challenge_badge')}</span>
    </div>
   </div>
  </header>
  {!online&&<p role="status" className="border-b border-amber-300 bg-amber-50 px-5 py-3 text-center text-sm text-amber-950">{t('offline_note')}</p>}
  <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-8 outline-none sm:px-8">{children}</main>
  <footer className="mx-auto max-w-6xl px-5 pb-10 text-xs leading-5 text-slate-500 sm:px-8">{t('footer')}</footer>
 </div>
}

export function ApplicationShell({children}:{children:ReactNode}){
 return <LanguageProvider><ShellChrome>{children}</ShellChrome></LanguageProvider>
}
