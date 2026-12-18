---
title: Plant simulation for MES testing
summary: Migration of a LabVIEW-based plant simulation, so that changes to a manufacturing execution system can be tested without touching the real plant.
status: done
period: 2020–2021
updated: 2026-12-17
topics: [industrial]
stack: [LabVIEW, LinkMaster, OPC DA, VBA]
work: true
---

Nobody wants to test a new recipe step on the real plant first. A simulation answers the execution system the way the equipment would.

## What the migration involved

- Moving the LabVIEW application to a current version and operating system.
- Rebuilding the OPC links between simulation and control layer, and comparing the exported configuration with the design specification by script.
- Regression tests, documented for each simulated area.

## Where the time went

Into the space between the programs: DCOM permissions, and the load on the OPC bridge when many small updates arrive at once.
