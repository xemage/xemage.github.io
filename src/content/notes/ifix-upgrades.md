---
title: Upgrading old iFIX systems without surprises
summary: Why a long-lived Proficy iFIX installation rarely upgrades in one jump, and what to check in scripts, SQL connections and alarms along the way.
date: 2026-12-17
topic: industrial
---

SCADA systems live long. I keep a structured knowledge base on Proficy iFIX from version 3.5 to 2026, because the same questions come back with every upgrade.

## Plan the route, not just the target

Old installations go through intermediate versions, typically 5.8 or 5.9, before they reach a current one. Each stop is a chance to test and a place to roll back to.

## What tends to break

- **Scripts.** The move to VBA 7.1 means old macros and controls need a review.
- **Tag names.** Version 6.0 allows names of up to 256 characters. Anything downstream that assumed short names needs checking.
- **History.** Classic Historian files need a plan of their own.
- **SQL connections.** iFIX uses 32-bit data sources, so the DSN belongs in the 32-bit ODBC administrator under `SysWOW64`. Newer ODBC drivers are also stricter about encryption and certificates.

## Alarms deserve their own pass

- Check the alarm queues under load; a queue that is too small loses alarms exactly when there are many.
- Suppress communication alarm storms at the source, so one broken link does not bury everything else.
- Use shelving along ISA-18.2 instead of disabling alarms and forgetting about it.
