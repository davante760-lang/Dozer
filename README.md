# Dave’s Dozer sales plan

Presentation edition, updated December 1, 2026. This is Dave’s proposed plan for winning new customers.

## Open the presentation

Open **preview.html** in a modern browser. The application, styles and research data are embedded, so no server or installation is needed. Research websites open online.

The four main pages cover the plan, target companies, selling approach and starting sales targets. Supporting pages contain the first 90 days, relevant experience and tools. The targeting page contains 12 clickable company logos. Each opens the facts, dates, buying roles and conversation I would start. These are research candidates, not confirmed leads.

## Sales goals

The main goal is eight new customers in Year 1 and twelve additional customers in Year 2. The supporting example totals 60 kits in Year 1 and 180 more in Year 2, including earned repeat orders. The trial math assumes 16 and 24 completed trials, with half buying; this is a planning assumption to validate. The earlier three-customer case is available under Slower sales.

## Assumptions

Sales targets, order sizes and the $13,000 hardware / $250 monthly software examples are planning assumptions to confirm. They are not approved pricing or a forecast. Customer results, buying decisions and installation capacity determine actual sales.

Company details and research links sit inside each company profile. The two injury-rate comparisons use company-wide published reports, not matched OSHA establishment records. Public safety data has reporting and coverage limits.

## Development

Serve this directory with:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

The development entry is `index.html`; `preview.html` is the packaged snapshot. Rebuild it after edits with `python3 scripts/build_offline.py`. Draft edits stay in memory until reload. Pilot drafts can be downloaded. Nothing is sent to a backend.

```sh
node --test model.test.mjs production.test.mjs
```
