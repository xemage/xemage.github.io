---
title: Self-directing agent on a single container
summary: A design for a long-running agent in an LXC container that plans its own next steps and sends easy work to free models, hard work to strong ones.
status: idea
started: 2026-12-05
topics: [ai, engineering]
stack: [LXC, multi-provider LLM routing, browser automation]
---

The question behind it: how far can an agent get on its own when it runs on one small container at home?

The design centres on an orchestrator that survives restarts, a router across several model providers that picks by difficulty and cost, a browser it can operate and a password manager for its own accounts. The interesting problems are the limits: what it may do without asking, and how to see afterwards what it did.
