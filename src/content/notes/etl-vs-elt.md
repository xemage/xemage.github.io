---
title: ETL or ELT? Plant data decides
summary: Both move data from sources into an analytics store; they differ in where the transformation happens and whether the raw data survives. Why that second point matters most for plant data.
date: 2026-12-18
topic: engineering
projects: [central-historian, scada-to-historian]
---

ETL and ELT use the same three steps: extract, transform, load. Only the order differs, and the order decides two things: where the computing happens, and whether you still have the original data afterwards.

## The two orders

**ETL: extract, transform, load.** Data is cleaned, converted and reshaped on the way, usually on an integration server, and only the finished result reaches the target. The target never sees the raw data.

**ELT: extract, load, transform.** Data lands in the target as it came from the source. Transformations run later, inside the target, with its own computing power, and can be run again.

## Side by side

| | ETL | ELT |
| --- | --- | --- |
| Where the transformation runs | On the way, in a separate tool or server | In the target system |
| What the target stores | The result | The raw data, plus results |
| A changed requirement | Rebuild the pipeline and reload from the source, if the source still has the data | Run a new transformation on the data that is already there |
| Data volume | Moderate; the integration server is the bottleneck | Large; scales with the target |
| Data shape | Best for a fixed, structured model | Also semi-structured data such as JSON or event logs |
| Sensitive data | Can be filtered or masked before it arrives | Arrives as it is, so access rights in the target must be right from day one |
| Typical target | Classic data warehouse | Cloud warehouse, lakehouse, data lake |
| Maturity | Decades of tools and practice | Younger, grown with cheap cloud storage and compute |

## When ETL is the better choice

- The target is small or expensive, and only a cleaned subset should arrive there.
- Personal or confidential data must not reach the target at all.
- The model is stable and the questions are known in advance, as in a classic report.

## When ELT is the better choice

- Data volumes are large and storage is cheap.
- The questions are not known yet, which is the normal state of analytics and AI projects.
- You want to be able to answer "what did the source actually send?" later.

## Why plant data leans towards ELT

In OT, the last point matters most. A historian already works this way: it stores the value, the time stamp and the quality as the source delivered them, and calculations run on top. A GxP environment asks for the same thing: ALCOA+ expects the original record to stay available, and a transformation that overwrites it destroys the evidence.

Two more reasons from the plant floor:

- **Requirements change after the fact.** Today's report averages per hour; next year's analysis needs the minute values or the alarm sequence. Only stored raw data can answer that question.
- **Errors happen in the transformation.** A wrong unit, a shifted time zone, a filter that dropped late data. With raw data in place, you fix the logic and recalculate. Without it, the error is permanent.

## It is rarely either-or

Most real pipelines mix both. A little transformation happens on the way, such as converting time stamps to UTC, attaching the quality code or masking user names, and everything else happens in the target. The useful question is not "ETL or ELT?" but: **which transformations am I prepared to make irreversible?** As few as possible, and every one of them documented.
