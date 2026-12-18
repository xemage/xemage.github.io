/**
 * Everything personal about the site lives here. Keep it technical:
 * no address, family, employer or private network details.
 */
export const site = {
  handle: 'emage',
  // Set to your real name if you want it shown; left empty it is never rendered.
  name: '',
  title: 'emage',
  description:
    'OT solutions engineer who writes software: SCADA, historians and validated data flows on the plant side, agent tooling and infrastructure on the other.',
  intro:
    'By day: SCADA, historians and data integrity in regulated production. After hours: multi-agent AI tooling, a Proxmox homelab and data services that ship through my own CI. I can talk to the plant engineer and the platform engineer, and then build the thing.',
  links: [
    { label: 'GitHub', href: 'https://github.com/xemage' },
    { label: 'GitLab', href: 'https://gitlab.com/em-age' },
    { label: 'hermage skills', href: 'https://hermage.github.io/' },
  ],
  // Shown on the About page only, not in the footer.
  linkedin: 'https://www.linkedin.com/in/manuel-harsch-164b2a109',
  // Add a public address here to show a "Write to me" button on the home page.
  email: '',
  // "Now": what has my attention at the moment. Edit freely; keep it short.
  now: {
    updated: '2026-12-17',
    items: [
      'Bringing separate plant archives together in one central historian.',
      'Getting SCADA alarms and audit trails into the historian without gaps.',
      'Hardening CWSO, the Go/Rust MCP backend for agent swarms in shadow workspaces.',
      'Centralising OS updates for all LXC containers with Ansible.',
    ],
  },
};
