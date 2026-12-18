---
title: Server health check for validated systems
summary: Update and revalidation of a custom .NET application (GAMP 5 category 5) that supports the daily maintenance checks on production servers.
status: done
period: 2021–2022
updated: 2026-12-17
topics: [industrial, coding]
stack: [C#, .NET, Oracle, XML, GAMP 5]
work: true
---

Checking servers by hand every morning is tedious, and tedious checks get skipped. This application does the round and reports what needs attention.

## What it checks

Windows services and event logs, disk space, system time, performance counters, and database alert logs and backups.

## What changed in the update

- Configuration moved from INI files to structured XML.
- Database checks became configurable queries instead of compiled code.
- The update ships with an installer and scripts for the database migration.

## The validated part

Custom software is the highest GAMP category, so the code is only half the work. Functional and design specifications, unit tests, installation on test systems and regression tests came with every step to production.
