import initSqlJs, { Database } from 'sql.js';
import fs from 'node:fs'; import path from 'node:path'; import {createRequire} from 'node:module'; import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);

const dataDir = process.env.STARTUPSIM_DATA_DIR??fileURLToPath(new URL('../data',import.meta.url)); const dbPath = path.join(dataDir, 'startupsim.sqlite');
let db: Database;
const schema = `CREATE TABLE IF NOT EXISTS runs (id TEXT PRIMARY KEY, data TEXT NOT NULL, created_at TEXT NOT NULL);`;
export async function getDb() { if (db) return db; const SQL = await initSqlJs({ locateFile: (f: string) => require.resolve('sql.js/dist/'+f) }); fs.mkdirSync(dataDir,{recursive:true}); db = fs.existsSync(dbPath) ? new SQL.Database(fs.readFileSync(dbPath)) : new SQL.Database(); db.run(schema); persist(); return db; }
export function persist(){ if(!db)return; fs.writeFileSync(dbPath, Buffer.from(db.export())); }
export function saveRun(run:any){ db.run('INSERT OR REPLACE INTO runs(id,data,created_at) VALUES(?,?,?)',[run.id,JSON.stringify(run),run.createdAt]); persist(); }
export function loadRun(id:string){ const r=db.exec('SELECT data FROM runs WHERE id=?',[id]); return r[0]?.values[0]?.[0] ? JSON.parse(String(r[0].values[0][0])) : null; }
export function listRuns(){ const r=db.exec('SELECT data FROM runs ORDER BY created_at DESC'); return r[0]?.values.map((v:any[])=>JSON.parse(String(v[0]))) ?? []; }
