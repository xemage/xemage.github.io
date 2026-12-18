---
title: FlatexClient
summary: An unofficial .NET client library for the flatex brokerage platform, with sessions, market data, portfolio snapshots and live prices.
status: active
started: 2026-04-16
updated: 2026-12-15
topics: [coding]
stack: [C#, .NET, Playwright, WebSocket, GitLab CI, NuGet]
repo: https://gitlab.com/em-age/flatexclient
featured: true
---

flatex offers no public API, so FlatexClient works one out from the web platform. It is not affiliated with or endorsed by flatex.

## What it covers

- **Sessions** bootstrapped through a real browser with Playwright, then kept alive, with an event when they expire.
- **Market data** from several venues, OHLC chart data and security news.
- **Portfolio and watchlists**: cash, equity and holdings, plus watchlist create, read, update and delete.
- **Live prices** over a WebSocket client that reconnects by itself.

## Care where it matters

Credentials are held encrypted in memory, requests are rate limited per account with retry backoff, and orders stop at pre-trade validation: the library does not submit live orders.

## How it ships

A GitLab pipeline tests the library and publishes a NuGet package on every version tag.
