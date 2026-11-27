# StartupSim

StartupSim is a local, single-user educational simulation for Software Project Management and Finance (24CSE151). It combines a warm, editorial React interface with a deterministic Express simulation engine and persistent SQLite storage.

## Run locally on Windows

```powershell
npm.cmd install
npm.cmd run seed
npm.cmd run dev
```

Open [http://127.0.0.1:5174](http://127.0.0.1:5174). The API health endpoint is available at [http://localhost:4000/api/health](http://localhost:4000/api/health). Keep PowerShell open while the application is running. Node.js and npm are required; no paid APIs, Docker or cloud subscriptions are needed.

Other commands: `npm.cmd test`, `npm.cmd run typecheck`, `npm.cmd run build`, `npm.cmd run lint`.

## Demonstration

Start a simulation with the default Food delivery scenario, Agile, ₹5,00,000, 12 weeks and 5 employees. Use **Next week** to advance the seeded engine. At week three, a requirements-change decision pauses the run. Select an option and continue. The Dashboard, Requirements, Planning, Financial management, Risk management and Timeline pages update from the same persisted run. Financial transactions can be exported as CSV.

## Academic coverage

The implemented core covers all five syllabus areas: process models and requirements; design/testing concepts; planning, WBS, people and risks; Agile/sprint concepts; and cost estimation, ledger and Earned Value metrics (BAC, PV, EV, AC, CV, SV, CPI, SPI, EAC, ETC and VAC).

Course: Software Project Management and Finance  
Course code: 24CSE151  
Institution: BNM Institute of Technology, Bengaluru.

## Documentation

- [Repair report](REPAIR_REPORT.md)
- [Original QA report](ORIGINAL_QA_REPORT.md)
- [Academic documentation](docs/README.md)
- [Software Requirements Specification](docs/StartupSim_SRS.docx)
- [UML diagrams](docs/StartupSim_UML_Diagrams.docx)
- [StarUML diagrams archive](docs/StartupSim_StarUML_Diagrams.zip)

## Known limitations

This first complete local build prioritizes a playable simulation lifecycle and the core academic evaluation path. UML diagrams, full drag-and-drop Kanban, report printing, and expanded event catalog/achievement pages are represented as extension points in the workspace but are not yet as deep as the core engine. The SQLite database is persisted through sql.js to avoid Windows native-module installation issues.

## Planning and QA notes

New simulations reconcile task baselines to the approved budget. The Project Planning page provides WBS, data-backed Gantt and Critical Path views. Critical Path uses a forward/backward pass over the dependency graph; resource constraints are intentionally excluded from CPM. See `FINAL_QA_REPORT.md` for executed checks and limitations.

## Demonstration strategy

For a beginner presentation, keep the default Agile configuration, advance one week at a time, watch PV/EV/AC and the health explanation, defer late scope when it threatens the baseline, and resolve mandatory decisions before advancing. Use Project Planning to show the WBS, Gantt schedule and critical path, then use Financial Management to explain CPI, SPI, CV and SV.

## Repaired source archive
Use a fresh extracted folder; existing user databases are not included. Run `npm.cmd ci` (or `npm.cmd install` if lockfile installation fails), `npm.cmd run seed`, then `npm.cmd run dev` in Windows PowerShell. Open http://127.0.0.1:5174. Close previous StartupSim servers before launching. On Node 22+ run `node --experimental-strip-types scripts/check-engine.mjs` for dependency-free engine checks. See REPAIR_REPORT.md for verified results and limitations; earlier FINAL_QA_REPORT.md describes the original version and is superseded.
