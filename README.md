# RenewStuff

RenewStuff is a free, self-hosted renewal intelligence workspace for contract owners, legal teams, and procurement. It keeps dates, obligations, clauses, approvals, counterparties, and renewal decisions in an open local data file.

## Features

- Contract repository with renewal dates, value, risk, owners, source references, and lifecycle stages.
- Counterparties, clauses, approval reviews, obligations, and renewal alerts.
- Search, filtering, sorting, detail inspection, CRUD, archive/restore, computed analytics, audit history, and workflow actions.
- JSON/CSV exports plus complete workspace import/export.
- No paid credentials or vendor account required for core workflows.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4200`. Data is persisted atomically in `data/renewstuff.json` and can be relocated with `RENEWSTUFF_DATA`.

## Scripts

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run secret-scan
```

## Architecture

`server/config.js` defines the schema and seeded workspace; `server/domain.js` owns validation, workflow mutations, analytics, and exports; `server/store.js` provides atomic persistence; `server/routes.js` exposes the local API; and `public/` contains the responsive dashboard.

## Self-hosting

Run `npm start` behind a trusted reverse proxy, persist the data file, and set `HOST`, `PORT`, and `RENEWSTUFF_DATA` for deployment. The app is intentionally local-first and does not require a hosted database.

## License

MIT
