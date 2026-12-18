---
title: OPC DA, A&E and UA in the same plant
summary: Three generations of OPC usually run side by side. What each one can do, why DCOM hardening broke some connections, and when a gateway helps.
date: 2026-12-17
topic: industrial
projects: [scada-to-historian, plant-simulation, central-historian]
---

New projects start with OPC UA. Existing plants run on what was installed, and that is often OPC Classic.

## What each one carries

| Standard | Carries | After an outage |
| --- | --- | --- |
| OPC DA | Current values with quality and time stamp | Nothing to catch up from; what was missed is gone unless the interface is redundant |
| OPC A&E | Alarms and events as they happen | No history either |
| OPC UA | Values, alarms and history in one standard | Values can be read back if the server offers history; alarms are [another story](../alarm-backfill/) |

## The DCOM part

OPC Classic relies on DCOM, and Microsoft has tightened DCOM security. Since 2023, Windows enforces a higher authentication level. A client that asks for less is refused, and the server logs event 10036.

- Look for that event before blaming the network.
- Check both sides. Client and server each have their own DCOM settings.
- Raise the authentication level of the client. Lowering security on the server is not a fix.

## When a gateway helps

A server such as KEPServerEX can sit next to the old source and translate between DA and UA. DCOM then stays on one machine, and only UA crosses the network.
