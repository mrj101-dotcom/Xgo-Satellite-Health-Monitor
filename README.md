# Xgo Satellite Health Monitor

**Version:** v1000.0  
**Price:** US$19  
**Type:** Offline / local-only simulated telemetry terminal

A phone-first dark terminal for learning satellite health monitoring with a
simulated fleet, battery / temperature / signal / fuel gauges, anomaly
injection, alerts, a health score, history bars and chart, and JSON export.

## Honest limits

Simulated telemetry only. This project does **not** connect to, track,
command, or predict real satellites. There is no real satellite connection
and no prediction claim. All values are generated locally in your browser
for education and interface testing.

## Run it

Open `index.html` in a browser. No build step, no account, no network.
Everything runs offline/local only with no external scripts or links.

## Try this

1. Pick a satellite from the simulated fleet.
2. Inject a thermal spike, battery drain, signal drop, fuel leak, or a
   fleet-wide solar flare.
3. Press **Simulate 1 tick** or turn on **Auto run**.
4. Watch gauges, health score, alerts, terminal log and history.
5. Press **Recover / clear fault**, then **Export JSON**.

## Features

- Left scrolling icon rail (Home, Fleet, Gauges, Inject, Alerts, History,
  Export, Help)
- 6 simulated satellites across LEO, polar, GEO, MEO and CubeSat orbits
- Search and sort the fleet
- Battery, temperature, signal and fuel gauges
- Health score (0–100) with Healthy / Watch / Degraded / Critical labels
- Adjustable alert threshold
- Anomaly injection and recovery
- Alerts list and terminal log
- Health history bars plus a locally drawn chart
- Export / copy JSON, created locally in the browser
- Every button works; fully offline

## Tests

Run the local checks with Node:

    node test.js

The suite contains 100+ checks covering files, honest wording, offline
operation, controls, gauges, anomaly injection, alerts, history and export.

## Licence

All Rights Reserved — Joel Garland / Xgo. See `LICENSE`.
Contributions are ask-first and pull-request only; moelzy merges. See
`CONTRIBUTING.md`.


## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Pick satellite → Check gauges → Inject anomaly → Review alerts.
