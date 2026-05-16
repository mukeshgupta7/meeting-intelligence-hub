export const PERSONAS = [
  { name: "Sarah", role: "PM", color: "#7C3AED", bg: "#F5F3FF", initials: "S" },
  { name: "Alex", role: "Engineering Lead", color: "#0369A1", bg: "#E0F2FE", initials: "A" },
  { name: "Marcus", role: "Design", color: "#B45309", bg: "#FEF3C7", initials: "M" },
  { name: "Priya", role: "DevOps", color: "#047857", bg: "#D1FAE5", initials: "P" },
];

export const SAMPLE_TRANSCRIPT = `[09:02] Sarah (PM): Alright everyone, let's get started. We have a lot to cover today. First up — the Q3 product roadmap.

[09:03] Alex (Engineering Lead): Before we dive in, I wanted to flag that the authentication service is still throwing intermittent 502s. I think we need to allocate time this sprint to fix it properly.

[09:04] Sarah (PM): Agreed. Alex, can you own that and give us an update by Thursday EOD?

[09:05] Alex (Engineering Lead): Sure, I'll dig into it. I might need help from Priya on the infra side.

[09:05] Priya (DevOps): Happy to help. Let's sync tomorrow morning, Alex?

[09:06] Alex (Engineering Lead): Works for me. 10am?

[09:06] Priya (DevOps): Done.

[09:07] Sarah (PM): Great. Now — the new dashboard feature. Marcus, where are we on the designs?

[09:08] Marcus (Design): I finished the high-fidelity mockups last night. I'll share them in Figma today. There are two directions — one is more data-dense, the other is cleaner but hides some metrics behind a click.

[09:09] Sarah (PM): Can we get stakeholder feedback before we lock in a direction? I'd say let's run a quick internal poll by Friday.

[09:10] Marcus (Design): I'll set that up. I'll also need sign-off from legal on the data export feature — apparently there are some GDPR implications.

[09:11] Sarah (PM): Yes, that's critical. Marcus, please loop in David from legal by end of today. This cannot slip.

[09:12] Marcus (Design): On it.

[09:13] Priya (DevOps): On the infra side, I've been evaluating moving our pipeline to Kubernetes. Initial tests are promising — we're seeing 40% lower latency in staging. I'd like to propose we do a phased migration starting next month.

[09:15] Alex (Engineering Lead): That's exciting. What's the rollback plan if things go sideways?

[09:16] Priya (DevOps): I have a documented rollback procedure ready. I'll share the proposal doc this week for everyone to review.

[09:17] Sarah (PM): Let's make it a discussion item for next week's meeting. Priya, send the proposal by Wednesday so people have time to read.

[09:17] Priya (DevOps): Will do.

[09:18] Sarah (PM): Last thing — Q3 OKRs. We're at 67% on our key results. We need to close the gap. Everyone please review your KRs and flag any that are at risk by tomorrow noon.

[09:20] Alex (Engineering Lead): I'm a bit concerned about the API uptime KR. The 502 issue is pulling us down.

[09:21] Sarah (PM): Let's address that with the fix you're working on. Anything else before we close?

[09:22] Marcus (Design): Just a reminder — the company all-hands is next Tuesday at 2pm. Sarah, you're presenting the product vision slide.

[09:23] Sarah (PM): Thanks for the reminder! I'll prep that this weekend. Okay — great meeting everyone. Let's execute.`;
