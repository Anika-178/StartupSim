import {spawn,spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const require=createRequire(import.meta.url);
const children=[];let stopping=false;
function stop(code=0){if(stopping)return;stopping=true;for(const child of children){if(!child.pid)continue;if(process.platform==='win32')spawnSync('taskkill',['/PID',String(child.pid),'/T','/F'],{stdio:'ignore'});else {try{process.kill(-child.pid,'SIGTERM')}catch{}}}process.exit(code)}
function start(entry,args,cwd){const child=spawn(process.execPath,[entry,...args],{cwd,stdio:'inherit',detached:process.platform!=='win32',env:{...process.env,PORT:'4000'}});children.push(child);child.on('error',e=>{console.error(e);stop(1)});child.on('exit',code=>{if(!stopping)stop(code??1)});}
start(fileURLToPath(new URL('../node_modules/tsx/dist/cli.mjs',import.meta.url)),['watch','src/server.ts'],root+'backend');
start(fileURLToPath(new URL('../node_modules/vite/bin/vite.js',import.meta.url)),['--host','127.0.0.1','--port','5174','--strictPort'],root+'frontend');
process.on('SIGINT',()=>stop());process.on('SIGTERM',()=>stop());
