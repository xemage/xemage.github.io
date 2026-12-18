---
title: Agent skills and plugins
summary: Packaged instructions, reference files and small scripts that teach an assistant one job, so the result no longer depends on who wrote the prompt.
date: 2026-12-17
ring: adopt
kind: technique
relevance: Recurring work becomes repeatable and can be versioned like code. Specifications and risk analyses are the next candidates.
projects: [gxp-skillpack, hermage-skills, emage-code]
---

A good prompt helps once. A skill keeps the instructions, the templates and the checks together, under version control, and can be handed to someone else.

## Where I use it

- **Regulated engineering:** the [GxP skill pack](../../projects/gxp-skillpack/) is my idea for drafting and reviewing specifications.
- **Small, public skills:** [hermage](../../projects/hermage-skills/) publishes single-purpose ones.

## What I learned about shipping them

- Claude Code installs plugins from a marketplace: a Git repository or a path with a `.claude-plugin/marketplace.json`.
- claude.ai takes a ZIP upload instead, for one person or for the organisation. The release has to fit the channel.
- Let a script check whatever a script can check. The model should not be the one counting requirements.
