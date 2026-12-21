---
title: URS template for data historians
summary: An idea for a reusable, project-neutral requirement specification for GxP data historians, with testable requirements, traced sources and a build pipeline.
status: idea
updated: 2026-12-17
topics: [industrial, coding]
stack: [YAML, Python, GAMP 5, Annex 11, IEC 62443]
---

Historian projects need a user requirement specification, and much of it is the same each time. The idea is a template that starts from the regulations and leaves only the project-specific values open.

## How it should work

- **Every requirement is testable,** with its own acceptance criterion and a reference to its source, such as EU GMP Annex 11, 21 CFR Part 11, PIC/S PI 041-1, GAMP 5, IEC 62443 or ISA-95.
- **The scope grows in steps:** SCADA, DCS and PLC as the base, then MES, then LIMS, several sites or cloud.
- **Placeholders sit in real sentences.** "Within `<XX>` minutes" can be filled in. "To be defined per project" cannot be tested.
- **System and supplier stay apart.** "The system must" and "the supplier must deliver" are different promises.

## What a historian has to promise

Buffer during an interruption. Store time stamps in UTC and keep the quality status. Mark a data gap as a gap and never interpolate across it. Only read from source systems, and hand data onwards through a DMZ.

## Built, not formatted

The requirements live in a YAML file. A pipeline checks them and generates the documents, including the links between requirements and sources.
