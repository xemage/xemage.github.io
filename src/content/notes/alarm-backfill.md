---
title: Your historian backfills values. Does it backfill alarms?
summary: After a connection loss, process values catch up over OPC UA, but alarms and events may not. Three ways to deal with it, and the one I trust for audit trails.
date: 2026-12-17
topic: industrial
projects: [scada-to-historian]
---

OPC UA Historical Access lets a historian adapter ask for the process values it missed during an outage. Alarms and conditions are a different part of the standard. With the AVEVA Adapter for OPC UA I found no robust way to replay them. For a trend that is a nuisance; for a GxP audit trail it is a gap.

## Three patterns

| Pattern | How it works | Verdict |
| --- | --- | --- |
| SQL staging | SCADA exports alarm and event lists to a staging table; a relational adapter polls it | Best fit for audit trails |
| Events as strings | Each event is packed into a string variable and uses the normal value backfill | Works, at the price of parsing later |
| Redundancy only | Two connections, no replay | Not enough on its own |

## Making the staging table reliable

- **Use a watermark.** The adapter remembers the last row it read and continues there after an outage.
- **Switch off filtering.** Exception and compression settings make sense for a temperature, not for events that must all be kept.
- **Let late data count.** Event frames have to be recalculated when older events arrive after newer ones.

## Test it like an auditor

Cut the connection, create alarms, reconnect, then compare the source list with the historian entry by entry.
