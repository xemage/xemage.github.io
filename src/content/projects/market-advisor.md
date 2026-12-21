---
title: Market analysis web app
summary: A design for a Docker-based web app in which specialised agents analyse stocks and suggest trades, and learn from how past suggestions turned out.
status: idea
started: 2026-09-27
topics: [coding, ai]
stack: [Docker, Python, FlatexClient]
---

A single-page app over a set of analysis agents, using free data sources and [FlatexClient](../flatexclient/). The first version is recommendation only: no orders, not even paper trades. It is a research exercise, not investment advice.

The neighbouring, running system is the [intraday market monitor](../market-monitor/).
