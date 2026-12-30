# Xgo Satellite Health Monitor

**Version:** v1000.0  
**Price:** A$20/month  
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

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Satellite Health Monitor uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: This project does not connect to, track, command, or predict real satellites.
