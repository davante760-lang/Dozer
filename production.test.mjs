import test from 'node:test';
import assert from 'node:assert/strict';
import {productionScenario,summaryProduction,mountProduction} from './production.js';
import {commercial} from './model.js';
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-6,`${actual} != ${expected}`);
test('reference production is 30 first-year and 90 second-year kits with timed software',()=>{
 const s=productionScenario(),r=summaryProduction(s);const [y1,y2]=r.years;
 assert.equal(y1.newKits,30);assert.equal(y2.newKits,90);
 close(y1.hardware,390000);close(y2.hardware,1170000);
 close(y1.service,26250);close(y2.service,220000);
 close(y1.exitArr,90000);close(y2.exitArr,360000);
 assert.equal(y1.activePaid,30);assert.equal(y2.activePaid,120);
 close(y1.combinedCommercial,416250);close(y2.combinedCommercial,1390000);
 assert.equal(r.maxMonthlyActivations,20);assert.equal(r.beyondHorizonUnits,0);
});
test('first deployments and expansions are distinct decisions',()=>{
 const r=summaryProduction(productionScenario());
 assert.deepEqual(r.years.map(y=>[y.firstDeployments,y.firstUnits,y.expansionScopes,y.expansionUnits]),[[3,20,1,10],[2,20,4,70]]);
 assert.equal(new Set(r.events.filter(e=>e.type==='first').map(e=>e.customer)).size,5);
 assert.equal(r.events.length,10);
});
test('three-month downside carries quantities beyond the 24-month boundary',()=>{
 const r=summaryProduction(productionScenario('2027-01',3));const [y1,y2]=r.years;
 assert.equal(y1.newKits,10);assert.equal(y2.newKits,80);
 close(y1.hardware,130000);close(y2.hardware,1040000);
 close(y1.service,8750);close(y2.service,157500);
 close(y1.exitArr,30000);close(y2.exitArr,270000);
 assert.equal(y2.activePaid,90);assert.equal(r.beyondHorizonUnits,30);
 assert.deepEqual(r.events.filter(e=>e.outsideWindow).map(e=>e.relativeMonth),[25,27]);
});
test('changing start month preserves relative cohorts and equations',()=>{
 const r=summaryProduction(productionScenario('2028-06'));
 assert.equal(r.events[0].date,'2028-10-01');assert.equal(r.events[0].relativeMonth,5);
 assert.equal(r.events.at(-1).date,'2030-05-01');
 close(r.years[0].service,26250);close(r.years[1].service,220000);
});
test('scenario excludes unprovided inherited and partner totals without double counting',()=>{
 const s=productionScenario(),r=commercial(s);
 assert.equal(s.baselineComplete,false);assert.equal(r.totals.partial,true);
 assert.equal(r.totals.bookings,null);assert.equal(r.totals.cash,null);
 assert.equal(new Set(s.cohorts.map(c=>c.key)).size,s.cohorts.length);
 assert.ok(s.cohorts.every(c=>c.origin==='candidate'&&c.partner==='no'&&c.hardware===13000&&c.rate===250));
 assert.ok(s.cohorts.every(c=>c.purchased===c.delivered&&c.delivered===c.active));
 assert.ok(s.cohorts.every(c=>c.end===''&&c.pauseFrom===''));
 assert.equal(s.capacity,'');
});
test('production is rendered immediately with a useful case and comparison',()=>{
 const handlers={};const root={innerHTML:'',addEventListener:(t,f)=>handlers[t]=f,removeEventListener:()=>{},querySelector:()=>({focus(){}})};
 const cleanup=mountProduction(root);
 assert.ok(root.innerHTML.includes('What I would'));assert.ok(root.innerHTML.includes('$220,000'));
 assert.ok(root.innerHTML.includes('70 through four'));assert.ok(root.innerHTML.includes('20 kits'));
 assert.ok(root.innerHTML.includes('$157,500'));
 handlers.click({target:{closest:sel=>sel==='[data-production-delay]'?{dataset:{productionDelay:'3'}}:null}});
 assert.ok(root.innerHTML.includes('Downside case'));assert.ok(root.innerHTML.includes('M27'));
 cleanup();
});
