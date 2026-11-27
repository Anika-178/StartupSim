declare module 'sql.js' {
  export class Database { constructor(data?: Uint8Array); run(sql: string, params?: any[]): void; exec(sql: string, params?: any[]): { values: any[][] }[]; export(): Uint8Array; }
  export default function initSqlJs(config?: { locateFile?: (file: string) => string }): Promise<{ Database: typeof Database }>;
}
