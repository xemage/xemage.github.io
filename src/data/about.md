## What I do

I'm an OT solutions engineer. My day job sits on the plant side of industrial automation, mostly in regulated (GxP) production:

- **Historians:** the AVEVA PI System from the interface node to the display, including Data Archive, Asset Framework, PI Vision, the Web API, buffering, OPC DA interfaces and the OPC UA and RDBMS adapters. ACRON and GE Historian as well, and Seeq for analytics.
- **Control systems:** unit and equipment programming in DeltaV, ABB Freelance and Siemens S7, followed through loop checks, FAT, SAT and commissioning.
- **SCADA:** COPA-DATA zenon, Proficy iFIX and Cimplicity, from architecture and upgrade paths to SQL integration and alarm tuning.
- **Equipment integration:** connecting process and laboratory equipment and monitoring systems over OPC UA and Module Type Packages, and comparing supplier offers against the specification.
- **Qualification:** requirements, design and configuration specifications, test plans and change management along GAMP 5.

A lot of that work turns out to be software work: moving process data without losing any, generating configuration from engineering sheets, and writing the .NET and Python tools that fill the gaps between systems.

Outside of that I build software and infrastructure for myself, mostly agent tooling for AI-assisted coding and data services that run in Docker on my own homelab.

## How I like to build

- **Local and self-hosted first.** Local embedding models and self-hosted open-source tools over paid, per-call cloud APIs. Free tiers where a public endpoint is needed.
- **Root causes, not guesses.** Fix the actual fault, write down why, and guard against configuration drift.
- **Plan, approve, execute.** The same discipline I put into emage.code: AI agents propose, a human approves, and every step is checked.
- **Containers and pipelines.** If it runs more than once, it runs in a container and is built by CI.

## Stack

| Area | What I use |
| --- | --- |
| Languages | C#/.NET, Python, Go, Rust, C, PowerShell, LabVIEW, Solana Anchor |
| AI tooling | Claude Code, OpenCode, Cline, Gemini CLI, GitHub Copilot, llama.cpp, MCP servers |
| Infrastructure | Proxmox VE, LXC, Docker, Portainer, Ansible, Ubiquiti networking, Synology NAS |
| Source and CI | Azure DevOps, self-hosted GitLab with runners, GitLab.com, GitHub |
| Data | PostgreSQL, TimescaleDB, Microsoft SQL Server, DBeaver |
| Industrial | AVEVA PI System, ACRON, Seeq, DeltaV, ABB Freelance, Siemens S7, COPA-DATA zenon, Proficy iFIX, Cimplicity, KEPServerEX |
| Protocols | OPC UA, OPC DA, OPC A&E, Modbus, BACnet, Profibus, Profinet, MQTT, MTP |
| Standards | GAMP 5, EU GMP Annex 11, 21 CFR Part 11, ALCOA++, IEC 62443, ISA-88, ISA-95, ISA-18.2, Purdue model |
| Workstations | Windows 11 with WSL2 (Ubuntu), Linux Mint, Obsidian for notes |

## About this site

The site is a set of Markdown files built with Astro and published by a GitHub Actions workflow. The trend on the front page is drawn from those files, so it grows as I add projects and notes.
