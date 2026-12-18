---
title: Industrial DataOps and the Unified Namespace
summary: Model and contextualise plant data once, between OT and IT, instead of in every point-to-point interface. I am looking at HighByte Intelligence Hub.
date: 2026-12-17
ring: assess
kind: platform
relevance: An agent or a report can only use plant data that carries its context. This is where that context could be added.
projects: [scada-to-historian]
---

A raw tag name says little to anyone outside the plant. Industrial DataOps tools sit between the sources (OPC UA, MQTT, SQL, historians) and the consumers (databases, cloud and AI services), and turn tags into modelled, described data. A Unified Namespace is the shared place where the result is published.

## Why only "assess"

I am evaluating where it fits, not running it. The open questions are who owns the models, and how such a layer is qualified when regulated data passes through it.

## What would move it to "trial"

One real data flow, from SCADA to a consumer, that is simpler with the hub than without it.
