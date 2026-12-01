import test from 'node:test';
import assert from 'node:assert/strict';
import {commercial,roi,exampleCommercial,exampleRoi,blankCommercial,blankRoi,pilotBalance,attribution,shiftMonth} from './model.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} != ${b}`);
const full=()=>{const s=exampleCommercial();Object.assign(s.cohorts[0],{purchased:'2027-01-01',delivered:'2027-01-01',active:'2027-01-01'});return s;};
test('100 kits distinguish hardware, service and exit ARR',()=>{const r=commercial(full());assert.deepEqual(r.errors,[]);close(r.totals.hardware,1300000);close(r.rows.slice(0,12).reduce((a,x)=>a+x.service,0),300000);close(r.totals.arr,300000);});
test('July 100 cohort has six months in year one and eighteen in 24 months',()=>{const r=commercial(exampleCommercial());close(r.rows.slice(0,12).reduce((a,x)=>a+x.service,0),150000);close(r.totals.service,450000);close(r.totals.arr,300000);close(r.totals.unitMonths,1800);});
test('unknown prices and opening baseline remain explicit',()=>{const s=full();s.cohorts[0].rate='';s.baselineComplete=false;let r=commercial(s);assert.equal(r.totals.arr,null);assert.equal(r.totals.service,null);assert.equal(r.totals.active,100);assert.equal(r.totals.partial,true);assert.equal(r.totals.cash,null);assert.equal(r.totals.bookings,null);assert.equal(commercial(blankCommercial()).totals.active,null);});
test('partial month activation and deactivation use half-open intervals',()=>{const s=full();Object.assign(s.cohorts[0],{units:1,active:'2027-07-16',purchased:'2027-07-01',delivered:'2027-07-01'});let r=commercial(s);close(r.rows[6].service,16/31*250);assert.equal(r.rows[6].mrr,250);Object.assign(s.cohorts[0],{active:'2027-07-01',end:'2027-07-16'});r=commercial(s);close(r.rows[6].service,15/31*250);assert.equal(r.rows[6].mrr,0);});
test('price changes and billable pauses use actual days',()=>{const s=full();Object.assign(s.cohorts[0],{units:1,rateDate:'2027-07-16',newRate:300});let r=commercial(s);close(r.rows[6].service,(15*250+16*300)/31);assert.equal(r.rows[6].mrr,300);Object.assign(s.cohorts[0],{pauseFrom:'2027-07-01',pauseTo:'2027-08-01'});r=commercial(s);assert.equal(r.rows[6].service,0);assert.equal(r.rows[6].active,0);assert.equal(r.rows[7].active,1);});
test('credit is counted once; over-credit is invalid',()=>{assert.equal(pilotBalance(13000,2500),10500);assert.equal(pilotBalance(13000,14000),null);assert.equal(pilotBalance('',2500),null);const s=full();s.cohorts[0].credit=2500;assert.equal(commercial(s).totals.hardware,1300000);});
test('capacity defers activation without manufacturing sales',()=>{const s=full();s.capacity=8;s.cohorts[0].units=20;const r=commercial(s);assert.deepEqual(r.rows.slice(0,3).map(x=>x.activated),[8,8,4]);assert.equal(r.totals.purchased,20);assert.equal(r.rows[0].delivered,20);s.capacity=0;assert.equal(commercial(s).totals.active,0);});
test('delays can place deployments outside horizon and retain warning',()=>{const s=exampleCommercial();s.delay=24;const r=commercial(s);assert.equal(r.totals.active,0);assert.ok(r.warnings.some(x=>x.includes('outside Month 24')));});
test('transfer adds no purchase or paid entitlement and JV batch deduplication rejects repeats',()=>{const s=full();s.cohorts.push({...s.cohorts[0],key:'transfer',kind:'transfer',units:10});let r=commercial(s);assert.equal(r.totals.purchased,100);assert.equal(r.totals.active,100);s.cohorts.push({...s.cohorts[0]});assert.ok(commercial(s).errors.some(x=>x.includes('Duplicate physical batch')));});
test('origin is exclusive even with partner assistance',()=>{assert.equal(attribution({origin:'inherited',partner:'yes'}),'Opening / inherited');assert.equal(attribution({origin:'candidate',partner:'yes'}),'Partner-assisted');assert.equal(attribution({origin:'candidate',partner:'unknown'}),'Unclassified');});
test('cash requires complete outflows and signed commitments require a definition',()=>{const s=full();s.cash=[{date:'2027-01-01',type:'receipt',amount:13000}];s.receiptsComplete=true;let r=commercial(s);assert.equal(r.totals.receipts,13000);assert.equal(r.totals.cash,null);s.cash.push({date:'2027-01-01',type:'outflow',amount:9000});s.outflowsComplete=true;s.commitments=[{date:'2027-01-01',amount:16000,reference:'Contract A'}];s.bookingsComplete=true;assert.equal(commercial(s).totals.bookings,null);s.bookingDefinition='Non-cancelable commitment';r=commercial(s);assert.equal(r.totals.cash,4000);assert.equal(r.totals.bookings,16000);});
test('ROI audit cases permit negative outcomes and show known-cost limitation',()=>{let s=exampleRoi();s.minutes=15;let r=roi(s);close(r.benefit,312500);close(r.cost,800000);close(r.net,-487500);close(r.ratio,-.609375);close(r.breakEven,38.4);assert.equal(r.complete,false);assert.equal(r.payback,null);s.minutes=30;close(roi(s).ratio,-.21875);s.minutes=60;close(roi(s).ratio,.5625);});
test('missing benefit, explicit zero and zero cost remain distinct',()=>{let s=exampleRoi();s.minutes='';assert.equal(roi(s).benefit,null);s.minutes=0;assert.equal(roi(s).ratio,-1);s.hardware=0;s.rate=0;s.extra=0;s.costComplete=true;assert.equal(roi(s).zeroCost,true);assert.equal(roi(s).ratio,null);assert.equal(roi(blankRoi()).cost,null);});
test('payback follows deployment and requires complete cash inputs',()=>{let s={...exampleRoi(),units:1,minutes:60,days:240,hourly:100,extra:0,costComplete:true,timingConfirmed:true,benefitType:'cash'};let r=roi(s);close(r.rows[6].cumulative,-750);close(r.rows[7].cumulative,1000);assert.equal(r.payback,8);s.benefitType='capacity';assert.equal(roi(s).payback,null);s.benefitType='cash';s.rollout=2;assert.equal(roi(s).rows[0].active,0);assert.equal(roi(s).rows[1].active,1);s.extra='';assert.equal(roi(s).payback,null);});
test('validation rejects invalid chronology, units and excessive recovered time',()=>{let s=full();s.cohorts[0].active='2026-12-01';assert.ok(commercial(s).errors.length);s=full();s.cohorts[0].units=-1;assert.ok(commercial(s).errors.length);const r={...exampleRoi(),minutes:600};assert.ok(roi(r).errors.length);});
test('month shifting clamps month-end days',()=>assert.equal(shiftMonth('2027-01-31',1),'2027-02-28'));

test('blank and incomplete ROI results have a stable rendering contract',()=>{
 const fields=['benefit','cost','net','ratio','complete','payback','paybackStatus','returnBelowZero','rows','breakEven','zeroCost','status','deployedUnits'];
 for(const input of [blankRoi(),{...exampleRoi(),units:''},{...exampleRoi(),months:''},{...exampleRoi(),rollout:''},{...exampleRoi(),ramp:''},{...exampleRoi(),units:-1}]){
  const result=roi(input);for(const key of fields)assert.notEqual(result[key],undefined,`missing ${key}`);
  assert.equal(result.breakEven,null);assert.equal(result.paybackStatus,'unavailable');
 }
});
test('economics renders blank ROI and cleared partial fields without undefined values',async()=>{
 const {mountEconomics}=await import('./economics.js');
 const listeners={};const results={};
 const root={innerHTML:'',addEventListener:(type,fn)=>{listeners[type]=fn;},removeEventListener:()=>{},contains:()=>true,querySelector:selector=>{
  if(selector.startsWith('#'))return results[selector]??=( {innerHTML:''});return {focus(){}};
 }};
 const dispose=mountEconomics(root);
 function click(dataset){listeners.click({target:{closest:()=>({dataset})}});}
 click({view:'roi'});
 assert.ok(results['#roi-results'].innerHTML.includes('Not provided'));
 assert.ok(!results['#roi-results'].innerHTML.includes('undefined'));
 assert.ok(!results['#roi-results'].innerHTML.includes('Month null'));
 click({action:'roi-example'});
 for(const name of ['units','months','rollout','ramp','hardware','rate','minutes','days','hourly','extra']){
  click({action:'roi-example'});
  listeners.input({target:{dataset:{input:name},value:'',type:'number'}});
  assert.ok(!results['#roi-results'].innerHTML.includes('undefined'),name);
  assert.ok(!results['#roi-results'].innerHTML.includes('NaN'),name);
 }
 click({action:'roi-clear'});
 assert.ok(results['#roi-results'].innerHTML.includes('Unavailable'));
 dispose();
});
