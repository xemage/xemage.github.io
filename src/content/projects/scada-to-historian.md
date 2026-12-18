---
title: SCADA to historian, qualified
summary: Connecting SCADA systems to a central AVEVA PI historian so that process values, alarms and audit trails all arrive, with the documents to prove it.
status: active
updated: 2026-12-17
topics: [industrial]
stack: [AVEVA PI System, OPC UA, zenon, MS SQL, PI AF]
work: true
---

Getting a value from a SCADA system into a historian is easy. Getting every value, every alarm and every audit trail entry there, and showing that nothing is missing after an outage, is the actual job.

## Two paths

- **Process values** travel over OPC UA. The adapter catches up from the SCADA side's history after an interruption.
- **Alarms and events** take a detour through a SQL staging table, because the OPC UA path does not reliably replay them. The [note on alarm backfill](../../notes/alarm-backfill/) has the reasoning.

In the Asset Framework, the incoming events become event frames, so an alarm has a start, an end and a context instead of being a line in a list.

## The other half

Design, installation and configuration specifications plus operational qualification tests, across separate development, test and production environments. The tests that matter most are the unpleasant ones: pull the network, wait, reconnect, compare.
