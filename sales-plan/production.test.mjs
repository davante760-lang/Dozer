import test from 'node:test';
import assert from 'node:assert/strict';
import {productionScenario,summaryProduction,mountProduction} from './production.js';
import {commercial} from './model.js';
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-6,`${actual} != ${expected}`);
test('goal production is 60 first-year and 180 second-year kits with timed software',()=>{
 const s=productionScenario(),r=summaryProduction(s);const [y1,y2]=r.years;
 assert.equal(y1.newKits,60);assert.equal(y2.newKits,180);
 close(y1.hardware,780000);close(y2.hardware,2340000);
 close(y1.service,55000);close(y2.service,472500);
 close(y1.exitArr,180000);close(y2.exitArr,720000);
 assert.equal(y1.activePaid,60);assert.equal(y2.activePaid,240);
 close(y1.combinedCommercial,835000);close(y2.combinedCommercial,2812500);
 assert.equal(r.maxMonthlyActivations,15);assert.equal(r.beyondHorizonUnits,0);
});
test('goal counts eight then twelve new customers and repeat orders only after a first purchase',()=>{
 const r=summaryProduction(productionScenario());
 assert.deepEqual(r.years.map(y=>[y.firstDeployments,y.firstUnits,y.expansionScopes,y.expansionUnits]),[[8,40,2,20],[12,60,12,120]]);
 const first=r.events.filter(e=>e.type==='first');
 assert.equal(first.length,20);assert.equal(new Set(first.map(e=>e.customer)).size,20);
 assert.equal(r.events.length,34);
 const firstMonth=new Map(first.map(e=>[e.customer,e.relativeMonth]));
 for(const repeat of r.events.filter(e=>e.type==='expansion')){
  assert.ok(firstMonth.has(repeat.customer),`Missing first order for ${repeat.customer}`);
  assert.ok(repeat.relativeMonth>firstMonth.get(repeat.customer),`Repeat precedes first order for ${repeat.customer}`);
 }
});
test('slower sales retains the original three then two customer schedule and its independent totals',()=>{
 const r=summaryProduction(productionScenario('2027-01',0,'slow'));const [y1,y2]=r.years;
 assert.deepEqual(r.years.map(y=>[y.firstDeployments,y.firstUnits,y.expansionScopes,y.expansionUnits]),[[3,20,1,10],[2,20,4,70]]);
 assert.equal(r.events.length,10);assert.equal(new Set(r.events.filter(e=>e.type==='first').map(e=>e.customer)).size,5);
 assert.equal(y1.newKits,30);assert.equal(y2.newKits,90);
 close(y1.hardware,390000);close(y2.hardware,1170000);
 close(y1.service,26250);close(y2.service,220000);
 close(y1.exitArr,90000);close(y2.exitArr,360000);
 close(y1.combinedCommercial,416250);close(y2.combinedCommercial,1390000);
 assert.equal(y1.activePaid,30);assert.equal(y2.activePaid,120);
 assert.equal(r.maxMonthlyActivations,20);assert.equal(r.beyondHorizonUnits,0);
});
test('delaying the goal by three months preserves orders but moves 45 kits beyond Year 2',()=>{
 const r=summaryProduction(productionScenario('2027-01',3));const [y1,y2]=r.years;
 assert.deepEqual(r.years.map(y=>y.firstDeployments),[5,12]);
 assert.equal(y1.newKits,25);assert.equal(y2.newKits,170);
 close(y1.hardware,325000);close(y2.hardware,2210000);
 close(y1.service,18750);close(y2.service,340000);
 close(y1.exitArr,75000);close(y2.exitArr,585000);
 assert.equal(y2.activePaid,195);assert.equal(r.beyondHorizonUnits,45);
 assert.deepEqual(r.events.filter(e=>e.outsideWindow).map(e=>e.relativeMonth),[25,25,26,26,27,27]);
 assert.equal(r.events.length,34);assert.equal(y2.activePaid+r.beyondHorizonUnits,240);
});
test('changing start month preserves relative cohorts and equations',()=>{
 const r=summaryProduction(productionScenario('2028-06'));
 assert.equal(r.events[0].date,'2028-10-01');assert.equal(r.events[0].relativeMonth,5);
 assert.equal(r.events.at(-1).date,'2030-05-01');
 close(r.years[0].service,55000);close(r.years[1].service,472500);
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
test('production renders the goal and can switch to slower sales and back',()=>{
 const handlers={};const root={innerHTML:'',addEventListener:(t,f)=>handlers[t]=f,removeEventListener:()=>{},querySelector:()=>({focus(){}})};
 const cleanup=mountProduction(root);
 assert.ok(root.innerHTML.includes('data-case="Goal case"'));
 assert.ok(root.innerHTML.includes('16 completed trials'));assert.ok(root.innerHTML.includes('24 completed trials'));
 assert.ok(root.innerHTML.includes('Half buying is a planning assumption'));
 assert.ok(root.innerHTML.includes('$472,500'));assert.ok(root.innerHTML.includes('$2,812,500'));
 assert.ok(root.innerHTML.includes('45 kits move past Year 2'));
 handlers.click({target:{closest:sel=>sel==='[data-production-case]'?{dataset:{productionCase:'slow'}}:null}});
 assert.ok(root.innerHTML.includes('data-case="Slower sales case"'));
 assert.ok(root.innerHTML.includes('Three in Year 1 is a slower-sales outcome, not my goal'));
 assert.ok(root.innerHTML.includes('$220,000'));assert.ok(root.innerHTML.includes('$1,390,000'));
 assert.ok(!root.innerHTML.includes('16 completed trials'));
 handlers.click({target:{closest:sel=>sel==='[data-production-case]'?{dataset:{productionCase:'goal'}}:null}});
 assert.ok(root.innerHTML.includes('data-case="Goal case"'));assert.ok(root.innerHTML.includes('16 completed trials'));
 cleanup();
});
