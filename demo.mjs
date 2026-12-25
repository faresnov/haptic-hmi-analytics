import {readFileSync} from 'node:fs';
import {analyze,comparePaired} from './analysis.mjs';
const args=process.argv.slice(2);const path=args[0]&&!args[0].startsWith('--')?args.shift():new URL('./examples/sample.json',import.meta.url);
const rows=JSON.parse(readFileSync(path,'utf8'));
if(args.length && (args.length!==3 || args[0]!=='--paired'))throw Error('Usage: node demo.mjs [file.json] [--paired reference comparison]');
console.log(JSON.stringify(args.length?{descriptive:analyze(rows),paired:comparePaired(rows,args[1],args[2])}:analyze(rows),null,2));
