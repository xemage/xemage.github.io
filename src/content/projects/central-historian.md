---
title: One historian for many plant systems
summary: A data management concept and proof of concept that bring separate infrastructure and production systems together in one central historian.
status: active
period: 2025–2026
updated: 2026-12-17
topics: [industrial]
stack: [ACRON, OPC UA, KEPServerEX, Siemens S7]
work: true
---

Sites grow system by system, and every system brings its own archive. Comparing two of them then means exporting two files. This work replaces that with one place to look.

## The order that works

1. **Take stock.** Which systems exist, what they record, and who uses the data.
2. **Write down what is needed,** including the interfaces, before choosing a product.
3. **Prove it small.** A proof of concept with real sources shows what the concept missed.
4. **Roll out in phases,** so each connected system is useful by itself.

## The technical core

Controllers and existing systems are read through OPC UA, with KEPServerEX as the gateway where a source cannot speak it. The historian reads and never writes back.
