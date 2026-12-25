const round=x=>Math.round(x*1000)/1000;
function summarize(x){const n=x.length,mean=x.reduce((a,b)=>a+b,0)/n;const sd=n>1?Math.sqrt(x.reduce((a,b)=>a+(b-mean)**2,0)/(n-1)):null;
 const sorted=[...x].sort((a,b)=>a-b), m=Math.floor(n/2);return {n,mean:round(mean),median:round(n%2?sorted[m]:(sorted[m-1]+sorted[m])/2),sd:sd===null?null:round(sd)};}
export function analyze(rows){
 const seen=new Set(), subjects=new Map(),groups=new Map();
 for(const r of rows){
  if(!r.subject||!r.condition||!r.task||!r.trial||!Number.isFinite(r.seconds)||r.seconds<=0||typeof r.success!=='boolean')throw Error('Invalid trial');
  const key=JSON.stringify([r.subject,r.condition,r.task,r.trial]);if(seen.has(key))throw Error('Duplicate trial');seen.add(key);
  const k=JSON.stringify([r.condition,r.task,r.subject]);if(!subjects.has(k))subjects.set(k,{condition:r.condition,task:r.task,seconds:[],success:[]});const s=subjects.get(k);s.seconds.push(r.seconds);s.success.push(Number(r.success));
 }
 for(const s of subjects.values()){
  const k=JSON.stringify([s.condition,s.task]);if(!groups.has(k))groups.set(k,{condition:s.condition,task:s.task,subjectSeconds:[],subjectSuccess:[],trials:0});const g=groups.get(k);g.subjectSeconds.push(s.seconds.reduce((a,b)=>a+b,0)/s.seconds.length);g.subjectSuccess.push(s.success.reduce((a,b)=>a+b,0)/s.success.length);g.trials+=s.seconds.length;
 }
 return [...groups.values()].sort((a,b)=>a.condition.localeCompare(b.condition)||a.task.localeCompare(b.task)).map(g=>({condition:g.condition,task:g.task,trials:g.trials,seconds:summarize(g.subjectSeconds),successRate:summarize(g.subjectSuccess)}));
}
export function comparePaired(rows, reference, comparison){
 if(!reference||!comparison||reference===comparison)throw Error('Choose two distinct conditions');
 analyze(rows); // validate input and duplicates first
 const sets=new Map();
 for(const r of rows){if(r.condition!==reference&&r.condition!==comparison)continue;
  if(!sets.has(r.task))sets.set(r.task,new Map());const task=sets.get(r.task);
  if(!task.has(r.subject))task.set(r.subject,new Map());const subject=task.get(r.subject);
  if(!subject.has(r.condition))subject.set(r.condition,[]);subject.get(r.condition).push(r);
 }
 const mean=x=>x.reduce((a,b)=>a+b,0)/x.length;
 return [...sets].sort(([a],[b])=>a.localeCompare(b)).map(([task,subjects])=>{
  let referenceOnly=0,comparisonOnly=0;const seconds=[],success=[];
  for(const subject of subjects.values()){
   const a=subject.get(reference),b=subject.get(comparison);
   if(!a){comparisonOnly++;continue;}if(!b){referenceOnly++;continue;}
   seconds.push(mean(b.map(x=>x.seconds))-mean(a.map(x=>x.seconds)));
   success.push(mean(b.map(x=>Number(x.success)))-mean(a.map(x=>Number(x.success))));
  }
  return {task,reference,comparison,paired:seconds.length,referenceOnly,comparisonOnly,secondsDelta:seconds.length?summarize(seconds):null,successRateDelta:success.length?summarize(success):null};
 });
}
