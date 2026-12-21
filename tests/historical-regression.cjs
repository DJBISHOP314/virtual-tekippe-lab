const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const s=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const src=JSON.parse(s.match(/^const SOURCE=(.*);$/m)[1]);
assert(s.includes(src));
const {reduceWeightStudy}=new Function(src+'\nreturn {reduceWeightStudy}')();
const points=JSON.parse(s.match(/const STUDY=(\[.*?\]);/)[1]);
const y=JSON.parse(s.match(/const TEKIPPE_GRAPH1=(\[.*?\]);/)[1].replace(/([,\[])\./g,'$10.'));
const approx=(a,b,t)=>assert(Math.abs(a-b)<t,`${a} vs ${b}`);
function compare(id){const r=reduceWeightStudy(points,id);assert.equal(r.stop,null);const b=r.averages.slice(2,17),rms=Math.sqrt(b.slice(1).reduce((s,z,i)=>s+(z.relative_rate_s_day-y[i+1])**2,0)/14);return {r,first:b[0].relative_rate_s_day,second:b[1].relative_rate_s_day,rms};}
const p=compare('pulley'),b=compare('candidate');
approx(p.first,.8702,.001);approx(p.second,.7551,.001);approx(p.r.final.relative_rate_s_day,.1478,.001);approx(p.r.final.amplitude_deg,1.23334,.0001);assert(p.rms<b.rms*.36);assert(p.first<y[0]-1.5);
const q=require('./pulley-candidate-study.json');assert(q.points.every(z=>z.audit[1]===0));assert(q.validation.every(z=>z.audit[1]===0));assert(q.baseAudit.audit[1]===0);
console.log('Benchmark regression PASS',{retainedRMS:b.rms,experimentalRMS:p.rms,experimentalFirst:p.first,experimentalFinal:p.r.final.relative_rate_s_day});
