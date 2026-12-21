---
title: "A leaner harness: what the Freehand paper changed in emage.code"
summary: A recent paper shows that frontier models do better with less scaffolding around them. I measured my own multi-agent harness against it, cut its always-loaded instructions by 71 % and found that the biggest cost was somewhere else.
date: 2026-12-21
topic: ai
projects: [emage-code]
---

[emage.code](/projects/emage-code/) wraps AI coding assistants in a working protocol: plans, approvals, task graphs, review gates, a security agent. That protocol is text, and every session pays for it. The paper [Freehand: The Bitter Lesson Comes to Agent Harnesses](https://arxiv.org/html/2612.02442v1) asks whether that text still earns its keep. I read it, measured emage.code against it and changed the harness in one day.

## What the paper claims

A harness is the loop around a model: it sends the context, runs the actions and returns what happened. Mainstream harnesses decide a lot before the model has seen the task. Prompts prescribe a workflow, tool suites and timeouts fix how to act, and compaction at a threshold decides what to remember.

Freehand replaces all of that with three things:

- **A shell.** The model writes the commands and sets each timeout itself, instead of choosing from twenty wrapped tools.
- **Its own memory.** The conversation history is an editable file, so the model prunes and condenses it with the same shell.
- **A meter.** After every turn the harness reports context size, tokens, cost and time. It never says what to do about them.

The prompt is about 200 words. With frontier models of three vendors, this beat each vendor's own harness in all 11 settings, by 5.1 points on average and at 49 % lower cost. With lower-tier models the vendor harnesses won again. The authors' summary: for weaker models presets are a crutch, for frontier models a cage.

## How far it applies

The paper tested single agents on headless benchmarks. emage.code is a multi-agent setup with project instructions, which the paper did not cover. So I took the direction and not the numbers:

| Finding | What it means for emage.code |
|---|---|
| Less fixed text scores better and costs less | Trim what loads in every session |
| Cheaper models still need the detail | Move the detail into task briefs and skills, do not delete it |
| Context that is never cut costs money | Look at long sessions, not only at the prompt |
| Limits belong to the environment, strategy to the model | Let GitLab enforce the branch rules and a meter report cost, instead of budgets in prose |

## What the measurement showed

Measuring came before changing anything. Two small scripts now do this: one counts what each assistant loads at start, the other reads the session logs and reports turns, tokens and cost per agent run.

1. **Every Claude Code session loaded about 11,900 tokens of rules.** Two paragraphs on MCP permissions alone were more than half of the main instruction file, and the wiki already held the same text.
2. **The trim is not the big saving.** Cutting that text is worth about 3 % of the measured cost. Its real benefit is fewer rules that contradict each other and more room for the task.
3. **The largest cost was the long-running top-level session.** It cost more than all 692 subagent runs together, because each turn paid for months of history again. Starting each plan in a fresh session, from its plan file and last checkpoint, saves more than any trim.
4. **The rules contradicted themselves.** One skill told agents to merge locally into `main`; another recommended `git reset --hard`, which the security rule blocks.
5. **Nobody had measured whether the harness improves results.** The earlier benchmark run never loaded the project instructions at all.

## What changed

The plan had sixteen small tasks. I wrote each one as a brief with exact steps, expected results and a tested patch, so that the cheapest model could carry it out without designing anything. A frontier model did the security review first; a mid-tier model took the two tasks that needed judgement.

- **Less text at start.** Claude Code now loads about 3,500 tokens instead of 11,900 (−71 %). A test fails the build if it grows again. PoC and Git details load only with the files they concern; the hard security limits stay always on.
- **A meter instead of budgets.** The token budget tables are gone. Cost comes from the session logs.
- **Review depth by risk.** A typo fix no longer needs a security review and a register entry of its own. Changes that touch security still do.
- **One living debt file** instead of 47 register versions that each said "as before".
- **Three MCP servers removed** from the default set, mainly to cut upkeep: Claude Code loads tool definitions on demand, so the token effect is small. It is a breaking change, with migration steps.
- **A repaired benchmark setup** that compares what emage.code actually installs, and reports cost first.

The mechanical tasks ran on the smallest model for cents each, and every commit matched its reviewed patch. The full test suite, over 3,100 tests, passed on the result. Most of the cost of the plan went into the security reviews, which is where I want it.

## What comes next

- **A small paid pilot:** the same benchmark tasks with no harness, with the old one and with the lean one. With 10 tasks it can show a difference in cost, not in score, and I will report it that way.
- **The orchestrator's fixed phases** and the mandatory skill table get the same question after the pilot: does the model still need them, or are they a cage by now?
- **A fresh session per plan** as a habit.

What this does not show yet is better results. Whether emage.code, lean or not, makes the model produce better code is unmeasured, and the pilot will not settle it either.

The lesson I take from the paper is not "delete the harness". It is to keep the rules the environment cannot enforce, put detail where the task needs it, and measure before you believe in anything.
