import {describe,it,expect} from 'vitest'; import {makeRun,metrics,advance,resolveDecision,calculateCriticalPath} from './engine.js';
describe('simulation engine',()=>{it('handles zero denominators',()=>{const m=metrics(makeRun());expect(m.cpi).toBe(null);expect(m.spi).toBe(null);expect(Number.isFinite(m.budgetUtilization)).toBe(true)});it('advances deterministically and records cost',()=>{const r=makeRun();advance(r);expect(r.week).toBe(1);expect(r.transactions.length).toBe(1);expect(r.tasks[0].completion).toBeGreaterThan(0)});it('pauses for and resolves an event once',()=>{const r=makeRun();r.week=2;advance(r);expect(r.status).toBe('Awaiting Decision');resolveDecision(r,'EVT-1','B');expect(r.status).toBe('Running');expect(()=>resolveDecision(r,'EVT-1','B')).toThrow()})});


describe('reported regressions',()=>{it('keeps beginner weekly salaries within the intended range',()=>{const r=makeRun();expect(r.employees.reduce((s,e)=>s+e.salary,0)).toBe(35000);expect(r.tasks.reduce((s,t)=>s+t.baseline,0)).toBe(500000)});it('calculates a dynamic health and CEO score',()=>{const r=makeRun();const m=metrics(r);expect(m.healthScore).toBeGreaterThan(0);expect(m.ceoScore).toBeGreaterThan(0);advance(r);expect(metrics(r).ac).toBe(35000)})});


