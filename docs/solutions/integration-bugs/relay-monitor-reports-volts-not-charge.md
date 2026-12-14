---
title: A second monitor sent volts but no charge, and the roster called its gauge unread
category: integration-bugs
module: mesh
date: 2026-12-05
last_updated: 2026-12-05
problem_type: integration_bug
component: data_feed
severity: medium
related_components:
  - mesh_roster
  - mesh_map
  - content_honesty
symptoms:
  - 'SIERRA Pinebrook Roof and SIERRA Pinebrook Tree read "Gauge unread" on /mesh while The Grid held a fresh battery reading for both'
  - 'The same for SIERRA Forest Meadows and SIERRA Eagle HQ: every repeater read by `reporterId: "relay"`'
  - 'grid_mesh_node showed `battery_percent: null` beside `battery_volts: 4.035`, read 17 minutes earlier'
root_cause: second_producer_different_field_set
resolution_type: display_fallback
applies_when:
  - 'A new producer starts writing into a feed the site already renders (a second monitor, a second gateway)'
  - 'The UI keys a state off one field when another field carries the same measurement'
tags:
  - telemetry
  - mesh
  - data-honesty
  - the-grid
---

# A second monitor sent volts but no charge, and the roster called its gauge unread

## Context

The /mesh roster's battery column was built when one monitor, `alanpi`, reported every
monitored repeater. That monitor works out a charge from the voltage and sends both:
`batteryVolts`, `batteryPercent`, `batteryPercentSource: "estimated"`. The site read only
`batteryPercent`. When it was null, the cell said "Gauge unread", meaning "a monitor reached
the site but could not read the battery".

In mid-November 2026 the relay (`sierra-meshrelay`, `reporterId: "relay"`) started reading the
Pinebrook repeaters through the Pinebrook gateway, logging in to each over the mesh. As of
2026-12-05 it also reads Forest Meadows and Eagle HQ. A MeshCore repeater's status reply
carries `battery_mv` and nothing else about the battery, and the relay passes it on as-is.
So those nodes arrive with:

- `mesh_node.geojson`: `batteryVolts`, and no `batteryPercent` or `batteryPercentSource` key;
- `/mesh/telemetry`: `batteryPercent: null`, `batteryPercentSource: ""` on every sample.

The roster read that as an unread gauge. It wasn't: the relay had read the battery minutes
earlier, and The Grid's own explorer showed the voltage.

## Resolution

Show the voltage when there is one and no charge (`renderBattery` in `mesh-view.ts`, the
repeater card in `mesh-map.ts`):

- The cell reads `4.04 V`. The bar's slot is kept but left blank (`visibility: hidden`) so
  the figures stay in one column. An empty track would read as an empty battery.
- No brass or orange. The thresholds (`ATTENTION_BATTERY_PCT`, `LOW_BATTERY_PCT`) are
  percentages, and the site does **not** convert a voltage into one. The cell chemistry at
  each site isn't known, and Eagle HQ reads 4.34 V, above a standard lithium cell's full
  charge, so a generic curve would be wrong. A note under the table, shown only when a row
  is in volts, says the page can't flag those as low.
- Sorting by battery ranks charges first, then volts, then no reading. A voltage and a
  percentage aren't interleaved, because they can't be compared.
- "Gauge unread" stays for a monitor that sent neither.

The sparkline and the 24 h chart are percentages, so these repeaters draw no trace there.
The chart's legend lists them with a dash.

## The lasting fix is upstream

If the relay or The Grid sends an estimated `batteryPercent` with
`batteryPercentSource: "estimated"`, like `alanpi` does, the warning tones, the sort, the
sparklines and the chart all work for these repeaters with no site change. That estimate
needs someone who knows each site's battery and charger. It doesn't belong in the browser.

## Lessons

1. **A state keyed off one field is a claim about every producer.** "Gauge unread" was true
   of `alanpi` and false of the relay. When a feed gains a producer, check the fields it
   actually fills before trusting the labels built for the first one.
2. **Check the raw feed before the UI.** `mesh_node.geojson` showed the shape difference at
   a glance: grouping the admin blocks by `reporterId` was enough.
