import test from 'node:test';import assert from 'node:assert/strict';import {analyze} from './analysis.mjs';
const row=(subject,trial,seconds)=>({subject,trial,seconds,condition:'A',task:'select',success:true});
test('weights participants equally even with unequal trial counts',()=>{const [g]=analyze([row('p1',1,2),row('p1',2,4),row('p2',1,7)]);assert.equal(g.seconds.mean,5);assert.equal(g.seconds.n,2);assert.equal(g.trials,3);});
test('rejects duplicate and invalid trials',()=>{assert.throws(()=>analyze([row('p1',1,2),row('p1',1,2)]),/Duplicate/);assert.throws(()=>analyze([row('p1',1,-2)]),/Invalid/);});
import {comparePaired} from './analysis.mjs';
test('paired difference uses complete subjects only',()=>{const rows=[['a','A',5],['a','B',3],['b','A',5],['b','B',4],['c','A',20]].map(([subject,condition,seconds])=>({subject,condition,seconds,task:'tap',trial:1,success:true}));const [result]=comparePaired(rows,'A','B');assert.equal(result.paired,2);assert.equal(result.referenceOnly,1);assert.equal(result.secondsDelta.mean,-1.5);});
test('unpaired data does not fabricate a contrast',()=>{const result=comparePaired([row('a',1,3)],'A','B')[0];assert.equal(result.paired,0);assert.equal(result.secondsDelta,null);});
