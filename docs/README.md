# StartupSim academic documentation

## Architecture

```mermaid
flowchart LR
  Browser[React + Vite] -->|REST JSON| API[Express API]
  API --> Engine[Deterministic simulation engine]
  Engine --> Finance[Earned Value calculations]
  API --> DB[(SQLite via sql.js)]
```

## Syllabus mapping

| Module | Implemented feature |
|---|---|
| 1 Process & requirements | onboarding methodology selection, SDLC navigation, requirements CRUD, change decision |
| 2 Design & testing | quality workspace, requirement-linked test cases, quality score and release concepts |
| 3 Planning & people | WBS tasks, dependencies, schedules, team capacity, morale and risk heatmap |
| 4 Agile | Agile methodology, weekly delivery rhythm and event-driven decision center |
| 5 Finance | transaction ledger, budget, PV/EV/AC, CV/SV, CPI/SPI, EAC/ETC/VAC and CSV export |

## EVM formulas

`BAC = approved budget`; `PV = scheduled task baseline value`; `EV = baseline × completion`; `AC = expense ledger total`; `CV = EV − AC`; `SV = EV − PV`; `CPI = EV / AC`; `SPI = EV / PV`; `EAC = BAC / CPI`; `ETC = EAC − AC`; `VAC = BAC − EAC`. Zero denominators are displayed as `N/A`.

## Use case

```mermaid
flowchart TD
 CEO --> Configure[Configure startup]
 CEO --> Advance[Advance week]
 CEO --> Decide[Resolve event]
 CEO --> Inspect[Inspect dashboard/modules]
 Advance --> Metrics[Recalculate metrics]
 Decide --> Metrics
 Metrics --> Persist[Persist run]
```

## Test plan

The backend Vitest suite verifies division-by-zero handling, deterministic advancement, transaction recording, event pausing, and duplicate decision prevention. Run `npm test` to execute the current suite.
