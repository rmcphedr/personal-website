export const services = [
  { slug: "audit", name: "Automation audit", audience: "When you know a process is slow, but need to choose what to fix first.", duration: "Typically 3–5 days", deliverables: ["Map the current workflow and its bottlenecks", "Rank practical opportunities by effort and value", "Leave with a build plan and a clear scope"] },
  { slug: "sprint", name: "Build sprint", audience: "When one workflow is ready to move from manual steps to a working system.", duration: "Typically about 2 weeks", deliverables: ["Build one workflow in your tools", "Add retries, alerts and human approval where needed", "Document the system and walk your team through it"] },
  { slug: "fractional", name: "Fractional engineering", audience: "When you have an automation backlog and need ongoing technical ownership.", duration: "Ongoing engagement", deliverables: ["Prioritise and work through the backlog", "Build, monitor and improve existing workflows", "Keep decisions and progress visible to your team"] },
  { slug: "partners", name: "Agency and consultant overflow", audience: "When your team has more AI or automation work than it can deliver alone.", duration: "Scoped per project", deliverables: ["Take on a defined piece of delivery work", "Work under your name or alongside your team", "Put everything through your review before it reaches the client"] },
] as const;

export const process = [
  { title: "Talk through the workflow", text: "Tell me what happens today, who owns it and where the friction is." },
  { title: "Define the scope", text: "We agree on the outcome, the checks that matter and what I need to access." },
  { title: "Build and test", text: "I build in your tools, test on real examples and keep a person in the loop where needed." },
  { title: "Handoff and improve", text: "You get documentation, a walkthrough and a clear path for monitoring and fixes." },
] as const;
