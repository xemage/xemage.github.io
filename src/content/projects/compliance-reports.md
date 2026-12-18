---
title: Reports for the authorities, without copy and paste
summary: Replacing a legacy reporting system with scheduled historian exports and Python, from raw values to a finished Excel file in the inbox.
status: done
period: 2018–2020
updated: 2026-12-17
topics: [industrial, coding]
stack: [ACRON, Python, CSV, Excel]
work: true
---

Plants have to report measured values to the authorities on a fixed schedule. When the old reporting system had to go, the reports still had to arrive.

## The chain

1. The historian exports values and events as scheduled jobs.
2. A Python script merges the exported CSV files into one Excel report.
3. A second script sends it by email.

Small scripts, and deliberately so. Every step leaves a file behind, so a question about a number can be traced back to the export it came from.
