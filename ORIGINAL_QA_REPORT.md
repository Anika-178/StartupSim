# StartupSim Final QA Report

Date: 2026-11-26

## Scope

This report covers the extracted project at `outputs/StartupSim`. Existing SQLite history was backed up before changes to `work/StartupSim-db-backup-2026-11-26.sqlite` and was not deleted or overwritten.

## Fixed issues

- Added functional WBS, Gantt and Critical Path views to Project Planning.
- Added forward/backward-pass CPM calculation with circular-dependency detection and float values.
- Reconciled new-run task baselines to the ₹5,00,000 approved budget.
- Preserved the repaired ₹35,000/week default beginner salary target for five employees.
- Added weekly PV/EV/AC snapshots and dynamic momentum chart data.
- Bound health score and CEO score to live simulation metrics.
- Added financial warning output and dynamic score/status calculations.
- Added quantified decision-option previews and backend guards for unresolved or terminal simulations.
- Added Simulation navigation entries for Decision Center, Achievements and Performance Report, plus System Design and Settings destinations.
- Preserved React StrictMode, safe async effects, stale-response protection and the Error Boundary.

## Verification commands and results

Executed from the extracted project root using `npm.cmd`:

```powershell
npm.cmd --workspace backend test
npm.cmd --workspace backend run typecheck
npm.cmd --workspace frontend run typecheck
npm.cmd --workspace frontend run build
```

Results:

- Backend tests: 5 passed.
- Backend typecheck: passed.
- Frontend typecheck: passed.
- Frontend production build: passed.
- Critical-path regression tests: passed.
- Beginner salary and baseline reconciliation tests: passed.
- SQLite backup created before modifications.

## Browser testing

Programmatic browser testing was attempted, but the available browser automation surface could not interact with the active browser address bar because input geometry was unavailable. No browser test is claimed as passed. The repository remains runnable with:

```powershell
npm.cmd run seed
npm.cmd run dev
```

Frontend: `http://127.0.0.1:5174`

Backend health endpoint: `http://localhost:4000/api/health`

## Remaining limitations

The project still contains educational placeholder content in some secondary syllabus pages. Full CRUD persistence for every secondary module, a complete twenty-event catalog, printable final-report generation and Playwright browser automation are not fully implemented in this repair pass. The core playable simulation, financial engine, decision flow, WBS/Gantt/CPM planning views and runtime reliability fixes are implemented and typechecked.
