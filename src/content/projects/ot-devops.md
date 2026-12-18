---
title: DevOps for plant software
summary: Git, build pipelines and backups for the kind of code that usually lives on an engineering laptop, from .NET libraries to SCADA add-ins and LabVIEW projects.
status: active
period: since 2022
updated: 2026-12-17
topics: [industrial, coding]
stack: [Azure DevOps, .NET, NuGet, LabVIEW, Python]
work: true
---

Plant software often outlives the laptop it was written on. I look after the platform that keeps it versioned, built and recoverable.

## What runs there

- **Shared .NET libraries,** built by a pipeline and delivered as NuGet packages.
- **SCADA add-ins** in C#, with their own build pipeline instead of a build on somebody's machine.
- **LabVIEW projects,** moved into version control.
- **A Python tool** that backs up the Git repositories outside the platform itself.

Part of the job is people: helping colleagues and apprentices with their first pipeline, container or Blazor app.
