import { commercial, blankCommercial, monthWindows, shiftMonth } from './model.js';
import { loadProductionScenario } from './economics.js';

const SLOW_SCHEDULE = [
 { customer:'A', month:5, units:5, type:'first', rationale:'First customer scope after qualification and a useful evaluation.' },
 { customer:'B', month:8, units:5, type:'first', rationale:'A second buyer validates that the use case repeats.' },
 { customer:'A', month:10, units:10, type:'expansion', rationale:'Additional machines only after the first scope earns funding.' },
 { customer:'C', month:12, units:10, type:'first', rationale:'Third initial deployment, with configuration and install capacity confirmed.' },
 { customer:'A', month:14, units:15, type:'expansion', rationale:'A larger next scope supported by operating evidence and a new budget decision.' },
 { customer:'B', month:16, units:15, type:'expansion', rationale:'Expansion follows adoption and a repeatable customer workflow.' },
 { customer:'D', month:18, units:10, type:'first', rationale:'A fourth buyer enters through the now better-understood use case.' },
 { customer:'C', month:20, units:20, type:'expansion', rationale:'Broader deployment requires proof across the next equipment mix.' },
 { customer:'E', month:22, units:10, type:'first', rationale:'A fifth initial buyer; not an assumed referral or channel agreement.' },
 { customer:'D', month:24, units:20, type:'expansion', rationale:'Year-two exit scope is funded separately and installed within capacity.' }
];

const GOAL_SCHEDULE = [
 ...Array.from({length:20},(_,i)=>({customer:String.fromCharCode(65+i),month:i+5,units:5,type:'first'})),
 {customer:'A',month:10,units:10,type:'expansion'},
 {customer:'B',month:12,units:10,type:'expansion'},
 ...Array.from({length:12},(_,i)=>({customer:String.fromCharCode(65+i),month:i+13,units:10,type:'expansion'}))
].sort((a,b)=>a.month-b.month);
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
const number=n=>new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let viewState={start:'2027-01',caseName:'goal',detailsOpen:false};

export function productionScenario(start='2027-01',delay=0,caseName='goal'){
 const first=monthWindows(start,1)[0];if(!first)throw new Error('A valid start month is required.');
 const schedule=caseName==='slow'?SLOW_SCHEDULE:GOAL_SCHEDULE;
 return {...blankCommercial(),kind:'conditional',label:caseName==='slow'?'Slower sales planning case':'Eight then twelve new-customer goal',start:first.key,delay,baselineComplete:false,scope:'New customers I win and their repeat purchases only. This example is not the company total.',cohorts:schedule.map(entry=>{
  const d=shiftMonth(first.key+'-01',entry.month-1);
  return {key:`conditional-${entry.customer}-${entry.month}`,name:`Customer ${entry.customer} · ${entry.type==='first'?'first deployment':'earned expansion'} (illustrative)`,kind:'new',units:entry.units,purchased:d,delivered:d,active:d,hardware:13000,rate:250,origin:'candidate',partner:'no',credit:'',end:'',pauseFrom:'',pauseTo:'',rateDate:'',newRate:'',production:{...entry}};
 })};
}
export function summaryProduction(scenario){
 const result=commercial(scenario);if(result.errors.length)throw new Error(result.errors.join(' '));
 const windows=monthWindows(scenario.start);const end=windows.at(-1).to;const begin=windows[0].from;
 const events=scenario.cohorts.map(c=>{const d=shiftMonth(c.active,Number(scenario.delay||0));const parsed=new Date(d+'T00:00:00Z');return {...c.production,date:d,relativeMonth:(parsed.getUTCFullYear()-begin.getUTCFullYear())*12+parsed.getUTCMonth()-begin.getUTCMonth()+1,outsideWindow:parsed>=end,hardware:c.units*c.hardware};});
 const years=[0,1].map(year=>{
  const rows=result.rows.slice(year*12,(year+1)*12),eventsInYear=events.filter(e=>e.relativeMonth>year*12&&e.relativeMonth<=(year+1)*12);
  const sum=key=>rows.reduce((a,r)=>a+r[key],0);
  return {year:year+1,from:rows[0].label,to:rows.at(-1).label,purchasedUnits:sum('purchased'),newKits:sum('purchased'),hardware:sum('hardware'),service:sum('service'),exitArr:rows.at(-1).arr,exitPaidUnits:rows.at(-1).active,activePaid:rows.at(-1).active,firstDeployments:eventsInYear.filter(e=>e.type==='first').length,firstUnits:eventsInYear.filter(e=>e.type==='first').reduce((a,e)=>a+e.units,0),expansionScopes:eventsInYear.filter(e=>e.type==='expansion').length,expansionUnits:eventsInYear.filter(e=>e.type==='expansion').reduce((a,e)=>a+e.units,0),combinedCommercial:sum('hardware')+sum('service')};
 });
 return {years,rows:result.rows,events,maxMonthlyActivations:Math.max(...result.rows.map(r=>r.activated)),beyondHorizonUnits:events.filter(e=>e.outsideWindow).reduce((n,e)=>n+e.units,0),totals:result.totals};
}

function yearCard(y){return `<article class="production-year"><span class="eyebrow">Year ${y.year}</span><div class="production-unit-number"><strong>${y.firstDeployments}</strong><span>${y.year===1?'new customers':'more new customers'}</span></div><p class="production-order-line"><strong>${number(y.purchasedUnits)} ${y.year===1?'kits total':'more kits'}</strong>, including ${y.expansionScopes} repeat order${y.expansionScopes===1?'':'s'}.</p><p class="target-year-note">${y.year===1?'Start with small orders. Earn repeat purchases.':'Keep finding new customers. Sell more to the customers I have won.'}</p></article>`;}
function cohortChart(rows){const max=Math.max(...rows.map(r=>r.active),1);return `<div class="production-chart"><svg viewBox="0 0 860 260" role="img" aria-labelledby="production-chart-title production-chart-desc"><title id="production-chart-title">Kits with paid software over 24 months</title><desc id="production-chart-desc">This example covers new business only. The full order schedule is below.</desc>${[0,.5,1].map(r=>`<line x1="55" x2="840" y1="${210-r*170}" y2="${210-r*170}" class="production-grid-line"/><text x="42" y="${214-r*170}" text-anchor="end">${number(r*max)}</text>`).join('')}<line x1="448" x2="448" y1="23" y2="215" class="production-year-divider"/><text x="250" y="20" text-anchor="middle">YEAR 1</text><text x="650" y="20" text-anchor="middle">YEAR 2</text>${rows.map((r,i)=>{const x=60+i*32.5,h=r.active/max*170;return `<rect x="${x}" y="${210-h}" width="23" height="${Math.max(h,1)}" rx="3" class="${r.index>12?'production-bar-two':'production-bar-one'}"><title>Month ${r.index} · ${r.label}: ${r.active} kits with paid software; ${r.activated} newly added</title></rect>${i%3===0||i===23?`<text x="${x+11}" y="237" text-anchor="middle">M${r.index}</text>`:''}`;}).join('')}</svg></div>`;}
function plainReason(e){return e.type==='first'?'The trial shows value. The buyer approves the order and installation.':`Customer ${e.customer} sees value, approves more kits and agrees installation dates.`;}
function eventTable(events){return `<div class="table-wrap production-table-wrap" tabindex="0" aria-label="Order schedule, scroll horizontally"><table><caption>Customer letters are made-up examples. Each order is delivered and starts software billing on the first day of the month shown.</caption><thead><tr><th>When</th><th>Customer</th><th>Order</th><th>Kits</th><th>Hardware sales value</th><th>What must happen first</th></tr></thead><tbody>${events.map(e=>`<tr class="${e.outsideWindow?'production-outside':''}"><th scope="row">M${e.relativeMonth}<small>${e.date}${e.outsideWindow?' · after Year 2':''}</small></th><td>Customer ${e.customer}</td><td><span class="production-order-pill ${e.type==='first'?'first':'repeat'}">${e.type==='first'?'First order':'Repeat order'}</span></td><td>${e.units}</td><td>${money(e.hardware)}</td><td class="production-rationale">${plainReason(e)}</td></tr>`).join('')}</tbody></table></div>`;}
function sensitivity(reference,slip){return `<section class="production-downside"><h2>If the goal takes three months longer</h2><p>${slip.beyondHorizonUnits} kits move past Year 2. The two-year total falls from ${reference.years[1].exitPaidUnits} to ${slip.years[1].exitPaidUnits} kits; this separate timing check keeps every order and price the same.</p><div class="table-wrap"><table><thead><tr><th>Measure</th><th>My plan</th><th>3 months longer</th></tr></thead><tbody>${[0,1].map(i=>`<tr class="production-year-label"><th colspan="3">Year ${i+1}</th></tr><tr><th>New customers</th><td>${reference.years[i].firstDeployments}</td><td>${slip.years[i].firstDeployments}</td></tr><tr><th>New kits</th><td>${reference.years[i].purchasedUnits}</td><td>${slip.years[i].purchasedUnits}</td></tr><tr><th>Hardware sales value</th><td>${money(reference.years[i].hardware)}</td><td>${money(slip.years[i].hardware)}</td></tr><tr><th>Software fees during the year</th><td>${money(reference.years[i].service)}</td><td>${money(slip.years[i].service)}</td></tr><tr><th>Year-end software run rate</th><td>${money(reference.years[i].exitArr)}</td><td>${money(slip.years[i].exitArr)}</td></tr>`).join('')}</tbody></table></div></section>`;}
export function mountProduction(root,data={}){
 const render=()=>{
  const isGoal=viewState.caseName==='goal';
  const scenario=productionScenario(viewState.start,0,viewState.caseName),current=summaryProduction(scenario);
  const reference=summaryProduction(productionScenario(viewState.start));
  const slip=summaryProduction(productionScenario(viewState.start,3));
  root.innerHTML=`<div class="production-module" data-case="${isGoal?'Goal case':'Slower sales case'}">
   <header class="page-heading"><span class="eyebrow">My two-year plan</span><h1>Win customers. <em>Grow each account.</em></h1><p class="lede">New customers I win myself, plus repeat orders after proving the value.</p></header>
   <div class="production-toggle" role="group" aria-label="Sales plan"><button type="button" data-production-case="goal" aria-pressed="${isGoal}" class="${isGoal?'active':''}">My goal</button><button type="button" data-production-case="slow" aria-pressed="${!isGoal}" class="${!isGoal?'active':''}">Slower sales</button></div>
   <p class="production-current-label" aria-live="polite">${isGoal?'Eight new customers in Year 1. Twelve more in Year 2.':'A fallback example: fewer buyers reach a purchase decision.'}</p>
   <div class="production-years">${current.years.map(yearCard).join('')}</div>
   ${isGoal?`<div class="production-funnel" aria-label="Trials needed for the goal"><p><strong>Year 1:</strong> 16 completed trials × half buying = 8 customers.</p><p><strong>Year 2:</strong> 24 completed trials × half buying = 12 more customers.</p></div><p class="production-condition">Half buying is a planning assumption. I would check it against actual results and what the team can install.</p>`:`<p class="production-condition">Three in Year 1 is a slower-sales outcome, not my goal. This example changes both the number and timing of orders.</p>`}
   <details class="production-detail" data-production-details ${viewState.detailsOpen?'open':''}><summary>See the numbers and assumptions</summary><div class="production-detail-body">
    <div class="production-detail-top"><label class="field production-start"><span>Start month</span><input type="month" value="${esc(viewState.start)}" data-production-start aria-label="Start month"></label><a class="btn primary" href="#economics" data-inspect-production>Change the numbers in the calculator</a></div>
    <section class="production-story"><h2>How I would build the business</h2>
     ${isGoal?`<p><strong>Year 1:</strong> learn the product and build trials in the first four months. Aim for one new customer a month from Month 5 through Month 12. At five kits each, that is 40 kits. Two repeat orders of ten kits bring the year to 60.</p><p><strong>Year 2:</strong> aim for one new customer a month: 60 more kits. Twelve repeat orders of ten kits add another 120. That is 180 additional kits, or 240 across both years.</p><p>The trial plan means roughly two completed trials a month during the eight selling months of Year 1, then two a month in Year 2. Start trials early enough to leave time for the buying decision and installation.</p>`:`<p><strong>Year 1:</strong> first orders arrive in Months 5, 8 and 12. One repeat order brings the year to 30 kits.</p><p><strong>Year 2:</strong> two additional customers and four repeat orders add 90 kits. That reaches 120 across both years.</p>`}
     <p>Repeat purchases are separate decisions. Each needs results, budget and an installation date.</p>
    </section>
    <section class="production-trajectory"><h2>Kits with paid software over time</h2>${cohortChart(current.rows)}${eventTable(current.events)}</section>
    <section class="production-feasibility"><h2>What I would check with the team</h2><ul><li>Can we deliver and install ${current.maxMonthlyActivations} kits in the busiest month of this example?</li><li>Can we support overlapping trials as well as paid installations?</li><li>How many trials lead to purchases, and how long does that take?</li><li>Do customers have the results and budget needed to buy more?</li></ul></section>
    ${sensitivity(reference,slip)}
    <section class="production-assumptions"><h2>Year-end software fees</h2><p>At the end of Year 1, monthly fees × 12 would be ${money(current.years[0].exitArr)}. At the end of Year 2, they would be ${money(current.years[1].exitArr)}. This annual run rate describes the pace at year-end; it is not extra sales to add to the totals below.</p>
     <h2>What the example assumes</h2><div class="production-assumption-grid">
      <div><h3>Prices and order sizes</h3><p>$13,000 per kit and $250 per month for software. The goal uses five kits per first order and ten per repeat order. These are planning assumptions, not current quotes or committed orders.</p></div>
      <div><h3>Timing</h3><p>Orders, delivery and software billing begin together on the first day of each listed month. The example assumes no cancellations, billing pauses, discounts or price changes.</p></div>
      <div><h3>The trial payment</h3><p>If the trial fee is credited toward purchase, it is part of the purchase price, not an extra sale. Confirm the actual fee and credit terms.</p></div>
      <div><h3>What the totals mean</h3><p>Hardware counts new kits. Software fees count the months customers pay. These examples are not accounting revenue, cash collected or profit; those need contract terms and costs.</p></div>
     </div><div class="table-wrap"><table><thead><tr><th>Period</th><th>Hardware sales value</th><th>Software fees during the year</th><th>Total</th></tr></thead><tbody>${current.years.map(y=>`<tr><th>Year ${y.year}</th><td>${money(y.hardware)}</td><td>${money(y.service)}</td><td>${money(y.combinedCommercial)}</td></tr>`).join('')}</tbody></table></div><p class="production-plain-note">The year-end run rate is not added here, because that would count software twice.</p>
    </section>
   </div></details>
  </div>`;
 };
 const onClick=e=>{
  const toggle=e.target.closest('[data-production-case]');
  if(toggle){viewState.detailsOpen=Boolean(root.querySelector('[data-production-details]')?.open);viewState.caseName=toggle.dataset.productionCase;render();root.querySelector(`[data-production-case="${viewState.caseName}"]`)?.focus();return;}
  const inspect=e.target.closest('[data-inspect-production]');if(inspect)loadProductionScenario(productionScenario(viewState.start,0,viewState.caseName));
 };
 const onChange=e=>{if(!e.target.matches('[data-production-start]'))return;if(!monthWindows(e.target.value).length){e.target.setCustomValidity('Choose a valid month.');e.target.reportValidity();return;}viewState.detailsOpen=true;viewState.start=e.target.value;render();root.querySelector('[data-production-start]')?.focus();};
 root.addEventListener('click',onClick);root.addEventListener('change',onChange);render();
 return ()=>{root.removeEventListener('click',onClick);root.removeEventListener('change',onChange);};
}
