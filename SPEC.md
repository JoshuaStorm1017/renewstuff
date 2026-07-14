# RenewStuff Specification

## Paid product being replaced

RenewStuff is a self-hosted alternative to Ironclad, LinkSquares, Juro, and ContractWorks renewal and obligation operations.

## User pain and pricing/lock-in problem

Legal and procurement teams lose renewal dates, notice windows, obligations, and owner history across shared drives and expensive contract repositories. Per-seat pricing, storage limits, automated reminder add-ons, and proprietary exports make it costly to keep a complete renewal program.

## Anti-lock-in headline

**Own every renewal date, obligation, and decision in an open local workspace.**

## Exact user workflows

1. Create, search, filter, sort, inspect, edit, archive, restore, and delete contract records.
2. Track counterparties, clauses, notice windows, renewal dates, value, owner, risk, and status.
3. Create obligations linked to contracts, assign owners, set due dates, and mark them complete or overdue.
4. Log renewal decisions, negotiation notes, approvals, and next actions with timestamps.
5. Review upcoming renewals, overdue obligations, spend by counterparty, and renewal-risk analytics.
6. Import/export workspace JSON and CSV; export an audit-ready renewal packet.
7. Configure workspace settings and retain activity history.

## Data model

Workspace; contracts; counterparties; obligations; renewal decisions; clauses; users; activity events. Every business record has an id, timestamps, archive state, and audit event.

## Must-have screens

Dashboard; Contracts; Counterparties; Obligations; Renewal Decisions; Clauses; Activity; Settings; import/export and detail inspector views.

## Local/self-hosted behavior

Runs with Node.js and a local JSON store, writes atomically, seeds realistic sample data, requires no paid SaaS credentials, supports a configurable data-file path, and can run behind a trusted reverse proxy or container.

## Acceptance criteria

- Core entities support CRUD, archive/restore, validation, detail inspection, search, filtering, and sorting.
- Linked obligations and renewal decisions preserve contract relationships and audit activity.
- Dashboard metrics are computed from persisted data, not hard-coded charts.
- JSON/CSV exports and workspace import work without vendor APIs.
- Responsive UI has useful empty/error states and no dead workflow buttons.
- README, MIT license, local setup, build scripts, tests, and deployment notes are present.

## Validation commands

`npm install`; `npm run typecheck`; `npm run lint`; `npm test`; `npm run build`; `npm run secret-scan`; marker scan; rendered desktop/mobile smoke workflow.

## GitHub publishing expectations

Set local identity to `JoshuaStorm1017`, scan for secrets, commit the finished app on `main`, create `JoshuaStorm1017/renewstuff` as a public repository if absent, push, and verify visibility.
