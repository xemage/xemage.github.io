/** Content for the home page that is not a collection entry. */

/** Counted from the public GitLab repositories emage.code, emage.code.cwso and flatexclient. */
export const stats = {
  counted: '2026-12-16',
  items: [
    { value: 2414, label: 'commits', hint: 'in three public repositories' },
    { value: 77, label: 'tagged releases', hint: 'same three repositories' },
    { value: 28, label: 'agent roles', hint: 'defined in emage.code' },
    { value: 27, label: 'agent skills', hint: 'defined in emage.code' },
  ],
};

/** The signal-flow diagram: plant floor to platform to agents. */
export const zones = [
  {
    id: 'plant',
    title: 'Plant floor',
    color: 'var(--alarm)',
    nodes: [
      { tag: 'PLANT.CTRL', title: 'Control & SCADA', text: 'DeltaV, ABB Freelance and Siemens S7 on the control side, COPA-DATA zenon, Proficy iFIX and Cimplicity above it. From unit programming and loop checks to upgrades and alarm tuning.', href: '/notes/ifix-upgrades/' },
      { tag: 'PLANT.HIST', title: 'Historians', text: 'AVEVA PI System end to end, plus ACRON and GE Historian: interfaces, buffering, asset models, displays and server moves. One place to look instead of one archive per system.', href: '/projects/central-historian/' },
      { tag: 'PLANT.ALM', title: 'Alarms & audit trails', text: 'Process values backfill after an outage; alarms often do not. Patterns that close the gap for data an auditor will ask about.', href: '/notes/alarm-backfill/' },
      { tag: 'PLANT.GXP', title: 'GxP & validation', text: 'From user requirements to IQ, OQ and PQ along GAMP 5, Annex 11 and 21 CFR Part 11. Including custom .NET software, revalidated.', href: '/projects/server-health-check/' },
    ],
  },
  {
    id: 'platform',
    title: 'Platform',
    color: 'var(--process)',
    nodes: [
      { tag: 'PLAT.VIRT', title: 'Proxmox & LXC', text: 'A homelab of unprivileged containers, one service each, on separated VLANs.', href: '/notes/homelab-overview/' },
      { tag: 'PLAT.DATA', title: 'Time-series data', text: 'PostgreSQL and TimescaleDB, including a jump from version 14 to 18 on the development server.', href: '/notes/postgres-18-timescaledb/' },
      { tag: 'PLAT.CI', title: 'CI/CD', text: 'Self-hosted GitLab with my own runners, a registry mirror and pipelines that fail when generated files drift.', href: '/notes/runner-hygiene/' },
      { tag: 'PLAT.OPS', title: 'Automation', text: 'Ansible to patch every container from one place instead of logging into each.', href: '/projects/lxc-updates/' },
    ],
  },
  {
    id: 'agents',
    title: 'AI agents',
    color: 'var(--agent)',
    nodes: [
      { tag: 'AGNT.PROTO', title: 'emage.code', text: 'One working protocol for several coding assistants: plan, human approval, validation gates.', href: '/projects/emage-code/' },
      { tag: 'AGNT.SWARM', title: 'CWSO', text: 'Parallel sub-agents in isolated workspaces, merged by syntax tree.', href: '/projects/cwso/' },
      { tag: 'AGNT.MCP', title: 'MCP servers', text: 'Building and wiring Model Context Protocol servers so agents can use real tools with scoped permissions.', href: '/radar/mcp/' },
      { tag: 'AGNT.LOCAL', title: 'Local models', text: 'llama.cpp with Vulkan on consumer GPUs, and local embeddings instead of per-call bills.', href: '/notes/local-coding-llm/' },
    ],
  },
];

export const range = [
  { title: 'Industrial & regulated', color: 'var(--alarm)', items: ['AVEVA PI System, AF, PI Vision', 'ACRON, GE Historian, Seeq', 'DeltaV, ABB Freelance', 'Siemens S7, TIA Portal', 'Proficy iFIX, Cimplicity, WinCC', 'OPC UA, OPC DA, OPC A&E, MQTT', 'KEPServerEX, LinkMaster', 'Modbus, BACnet, Profibus, Profinet', 'GAMP 5, Annex 11, Part 11, ALCOA++'] },
  { title: 'Software', color: 'var(--run)', items: ['C# / .NET, Blazor, WPF', 'Python, Go, Rust, C, LabVIEW', 'PowerShell and REST automation', 'PostgreSQL, TimescaleDB, MS SQL', 'SQL Server Reporting Services', 'Solana Anchor'] },
  { title: 'Infrastructure', color: 'var(--process)', items: ['Proxmox VE, LXC, Docker', 'VMware, Hyper-V, Nutanix CE', 'Windows Server, Debian, RHEL', 'Azure DevOps, GitLab CI, Ansible', 'PRTG, Grafana, Loki', 'pfSense, VLANs, Purdue zoning', 'Active Directory, Keycloak, OIDC'] },
  { title: 'AI engineering', color: 'var(--agent)', items: ['Multi-agent orchestration', 'MCP servers and tool design', 'Agent skills and plugins', 'LLM-ready documentation', 'Token and context efficiency', 'Local inference and embeddings'] },
];

export const reasons = [
  { title: 'Speaks plant and platform', text: 'zenon, iFIX, PI and qualification documents on one side; containers, pipelines and code on the other. No translator needed.' },
  { title: 'Finishes and releases', text: 'Versioned releases, CI pipelines, tests and written decisions, on projects nobody assigned to me.' },
  { title: 'Puts guardrails on AI', text: 'My agent tooling is built around human approval, isolation and validation gates: what a regulated environment asks for.' },
];
