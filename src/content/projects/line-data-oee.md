---
title: Packaging lines in the historian, with OEE
summary: Connecting packaging machines from different makers to one PI System, so that line availability and every stop become visible on one screen.
status: done
period: 2020–2022
updated: 2026-12-17
topics: [industrial]
stack: [KEPServerEX, OPC UA, PI Connector, PI AF, PI Vision]
work: true
---

A packaging line is a row of machines from different makers, each with its own controller and its own idea of what "running" means.

## The path of a signal

PLC, KEPServerEX, OPC UA, PI Connector, Data Archive, Asset Framework, PI Vision. Each step is simple; keeping hundreds of tags consistent across all of them is the work, so the tag lists were prepared in one place and imported.

## Availability you can ask questions about

- **Templates** in the Asset Framework describe a machine type once and are reused for every line.
- **Event frames** capture each stop with start, end and reason.
- **Displays** show the line overview and the history of interruptions.

## The surprise

Time stamps. When a source server's clock is wrong, every downtime calculated from it is wrong too.
