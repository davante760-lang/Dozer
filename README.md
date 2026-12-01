# Dave’s Dozer sales plan

Presentation edition, updated December 1, 2026. This is Dave’s proposed plan for winning new customers.

## Open the presentation

Open **preview.html** in a modern browser. The application, styles and research data are embedded, so no server or installation is needed. Research websites open online.

The four main pages cover the plan, target companies, selling approach and starting sales targets. Supporting pages contain the first 90 days, relevant experience and tools. Twelve researched prospects are reference material, not confirmed leads.

## Assumptions

Sales targets, order sizes and the $13,000 hardware / $250 monthly software examples are planning assumptions to confirm. They are not approved pricing or a forecast. Customer results, buying decisions and installation capacity determine actual sales.

Practical research links remain on the targeting page. Public safety data has reporting and coverage limits.

## Development

After editing the JavaScript, CSS or data, rebuild the offline copy with `python3 scripts/build_offline.py`. The root `index.html` is ready for any static web host; no build or package installation is required.



Serve this directory with:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

The development entry is `index.html`; `preview.html` is the packaged snapshot. Draft edits stay in memory until reload. Pilot drafts can be downloaded. Nothing is sent to a backend.

```sh
node --test model.test.mjs production.test.mjs
```
