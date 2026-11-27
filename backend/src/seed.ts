import {getDb,saveRun,loadRun} from './db.js'; import {makeRun} from './engine.js'; await getDb(); if(!loadRun('demo-run'))saveRun(makeRun({id:'demo-run'})); console.log('Demo ready');
