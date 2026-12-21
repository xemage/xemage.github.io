---
title: Operations dashboard in .NET
summary: A web dashboard for plant operations that combines data from existing plant systems, from the first specification to commissioning.
status: done
period: 2023–2024
updated: 2026-12-17
topics: [industrial, coding]
stack: [C#, .NET, Blazor, REST API, Azure DevOps]
work: true
---

Operators had the data, spread over several systems. The dashboard brings what matters for the shift onto one page.

## Parts I worked on

- Reviewing the specification and turning wishes into requirements.
- An API client that fetches values from the existing reporting system.
- Background jobs that collect data on a schedule, so a page view never waits for a plant system.
- The build pipeline, and the question of how a web application lives inside an OT network.

Designers outside the team shaped the interface. That was worth it: a plant screen full of correct numbers can still be unreadable.
