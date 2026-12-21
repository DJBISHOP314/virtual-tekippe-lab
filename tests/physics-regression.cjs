/* Node 20+; exact worker kernel from index.html. No browser/API/key required. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const match=html.match(/^const SOURCE=(.*);$/m);assert(match);
const source=JSON.parse(match[1]);assert(html.includes(source),'inline and worker kernels differ');
const K=vm.runInNewContext(source+'\n({makeModel,trainBreakdown,trainDynamic,createSimulation,auditClearance,reduceWeightStudy})');
const p=require('./nominal-settings.json');
const approx=(a,b,tol,msg)=>assert(Math.abs(a-b)<=tol,msg??`${a} != ${b}`);
const model=K.makeModel(p);const loss=model.train.idealNm-model.train.netNm;
assert(loss>0);let state=Array(21).fill(0);state[5]=.1;let f=K.trainDynamic(model,state,model.train.idealNm);
approx(f.torque,model.train.netNm,1e-12);assert(f.loss>0);state[5]=-.1;f=K.trainDynamic(model,state,model.train.idealNm);approx(f.torque,model.train.idealNm+loss,1e-12);assert(f.loss>0&&f.inputPower<0);
function run(q,dt=.0001){const c=K.createSimulation({...p,...q,dt});c.advance(8);const d=c.drain();assert(!d.summary.stop,d.summary.stop);assert(d.summary.lockCount>=7);assert(d.summary.trainDissipation_uJ>=0);assert(d.summary.maxEnergyBalanceError_nJ<1);const b=d.beats.slice(-4),pk=d.peaks;const rate=86400*(b.length/b.reduce((a,x)=>a+x.beat_s,0)-1),slope=(pk.at(-1).amplitude_deg-pk.at(-3).amplitude_deg)/(pk.at(-1).time-pk.at(-3).time);const a=K.auditClearance(c.model,[...d.samples,...d.events]);assert.equal(a.collisionFrames,0);return {rate,slope,frames:a.frames,pen:a.maxPenetration_um,residual:d.summary.maxEnergyBalanceError_nJ};}
const baseline=run({driveLb:12,initialAmplitudeDeg:1}),high=run({driveLb:24,initialAmplitudeDeg:1}),settled=run({driveLb:24,initialAmplitudeDeg:1.0180716});assert(Math.abs(baseline.slope)<2e-6);assert(high.slope>0);assert(Math.abs(settled.slope)<2e-6);approx(high.rate-baseline.rate,.5501,.02);approx(settled.rate-baseline.rate,.162,.02);
const half=run({driveLb:24,initialAmplitudeDeg:1},.00005);approx(half.rate,high.rate,.005);
const sim=K.createSimulation(p);sim.advance(10);let before=sim.drain();sim.setWeight(24);sim.advance(20);let after=sim.drain();assert(!after.summary.stop);assert(after.summary.train.weightLb===24);assert(after.summary.trainDissipation_uJ>before.summary.trainDissipation_uJ);assert(after.events.some(x=>x.event==='weight_change'||x.type==='weight_change'||x.kind==='weight_change'));console.log('PASS', {baseline,high,settled,half,liveDissipation:after.summary.trainDissipation_uJ});
