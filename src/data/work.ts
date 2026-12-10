export const legalOpportunityEngine = {
  name: "Legal Opportunity Engine",
  repository: "https://github.com/rmcphedr/vargas-opportunity-engine",
  diagram: "/work/legal-opportunity-engine/pipeline-workflow.png",
  videoPoster: "/work/legal-opportunity-engine/pipeline-sources.png",
  evaluationScreenshot: "/work/legal-opportunity-engine/opportunity-evaluation.png",
  outreachDraftScreenshot: "/work/legal-opportunity-engine/editable-outreach-draft.png",
  video: "/work/legal-opportunity-engine/pipeline-ui.mp4",
} as const;

export const baOpportunityEngine = {
  name: "BA Opportunity Engine",
  repository: "https://github.com/rmcphedr/ba-recruiting-engine",
  commandCenterScreenshot: "/work/ba-opportunity-engine/event-command-center.png",
  sourceNetworkScreenshot: "/work/ba-opportunity-engine/source-network.png",
  leadEvidenceScreenshot: "/work/ba-opportunity-engine/lead-evidence.png",
} as const;

export const seedline = {
  name: "Seedline",
  repository: "https://github.com/rmcphedr/seedline",
  explorerScreenshot: "/work/seedline/opportunity-explorer.png",
  videoPoster: "/work/seedline/decide-poster.jpg",
  video: "/work/seedline/decide-workflow.mp4",
  systemFlow: "/work/seedline/system-flow.png",
} as const;

export const legalWorkMedia = [
  { kind: "video", title: "Pipeline walkthrough", description: "A 16-second tour of the operator interface.", detail: "This shows interface stages in a client-neutral preview, without a live provider run or message delivery.", thumbnail: legalOpportunityEngine.videoPoster, src: legalOpportunityEngine.video, alt: "Legal opportunity pipeline interface preview" },
  { kind: "image", title: "Opportunity evaluation", description: "Scores, qualifying reasons, and evidence in one view.", detail: "A fictional in-house counsel role with its policy reasons, supporting evidence, and assessment history.", thumbnail: legalOpportunityEngine.evaluationScreenshot, src: legalOpportunityEngine.evaluationScreenshot, alt: "Opportunity evaluation showing a qualified counsel role, policy reasons, supporting evidence, and assessment history" },
  { kind: "image", title: "Editable outreach draft", description: "A ranked queue beside a draft the operator controls.", detail: "A fictional company opportunity with an editable message and manual save and record-sent actions.", thumbnail: legalOpportunityEngine.outreachDraftScreenshot, src: legalOpportunityEngine.outreachDraftScreenshot, alt: "Ranked company opportunities beside an editable email draft with manual save and record-sent actions" },
] as const;

export const baWorkMedia = [
  { kind: "image", title: "Event command center", description: "Staffing need, search activity, and the next leads to review.", detail: "A dashboard preview for a fictional event. The counts and completed runs are sample data saved locally in the browser.", thumbnail: baOpportunityEngine.commandCenterScreenshot, src: baOpportunityEngine.commandCenterScreenshot, alt: "BA recruiting dashboard showing an event's staffing need, discovery activity, and lead pipeline" },
  { kind: "image", title: "Reusable source network", description: "Local communities and pages organized for future searches.", detail: "The source directory tracks qualification, audience, activity, and lead links in a fictional local demo. Metrics do not refresh automatically.", thumbnail: baOpportunityEngine.sourceNetworkScreenshot, src: baOpportunityEngine.sourceNetworkScreenshot, alt: "Source directory showing local recruiting communities with qualification and activity information" },
  { kind: "image", title: "Lead evidence", description: "A candidate profile tied back to its source and search query.", detail: "The fictional example shows why a lead surfaced, the source page, and its discovery run. It is a review interface, not a verified candidate placement.", thumbnail: baOpportunityEngine.leadEvidenceScreenshot, src: baOpportunityEngine.leadEvidenceScreenshot, alt: "Lead detail showing discovery evidence, source page, search query, and contact paths" },
] as const;

export const seedlineWorkMedia = [
  { kind: "image", title: "Funding explorer", description: "Reviewed programs gathered in one searchable place.", detail: "A local demo capture of the public explorer. Listings show the recorded program details at the time of capture; founders still check current terms with the funder.", thumbnail: seedline.explorerScreenshot, src: seedline.explorerScreenshot, alt: "Seedline funding explorer with search filters and published opportunity cards" },
  { kind: "video", label: "VIDEO / 18 SEC", title: "From match to decision", description: "An 18-second walkthrough of ranking and a sourced eligibility question.", detail: "The local demo shows a fictional founder reviewing ranked matches, answering a focused question, and confirming a profile update. It does not submit an application.", thumbnail: seedline.videoPoster, src: seedline.video, alt: "Seedline walkthrough showing funding recommendations and a founder-confirmed profile answer" },
  { kind: "image", label: "SYSTEM MAP", title: "System flow", description: "How reviewed funding facts meet confirmed founder information.", detail: "The implementation map shows the separate funding-catalog and founder journeys. Source-backed program facts are reviewed before publication; profile suggestions require founder confirmation.", thumbnail: seedline.systemFlow, src: seedline.systemFlow, alt: "Seedline system flow from funding source discovery and human verification to founder profile matching and next steps" },
] as const;
