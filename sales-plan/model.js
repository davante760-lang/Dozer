/* Pure economics functions. No storage, DOM, or company forecast defaults. */
export const num = value => value === '' || value === null || value === undefined ? null : Number(value);
const DAY=86400000;
export function date(value){ if(!value) return null; const d=new Date(value.length===7 ? value+'-01T00:00:00Z' : value+'T00:00:00Z'); return Number.isFinite(+d)?d:null; }
export const iso = d => d.toISOString().slice(0,10);
export function shiftMonth(value,n){const d=date(value);if(!d)return null;const day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);const end=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(day,end));return iso(d);}
export function monthWindows(start,count=24){const d=date(start);if(!d)return [];d.setUTCDate(1);return Array.from({length:count},(_,i)=>{const from=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+i,1)),to=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+i+1,1));return {index:i+1,from,to,key:iso(from).slice(0,7),days:(to-from)/DAY,label:new Intl.DateTimeFormat('en-US',{month:'short',year:'numeric',timeZone:'UTC'}).format(from)};});}
export function attribution(c){if(c.origin==='inherited')return 'Opening / inherited';if(c.origin==='partner'||c.partner==='yes')return 'Partner-assisted';if(c.origin==='candidate'&&c.partner==='no')return 'Candidate-sourced';return 'Unclassified';}
export function pilotBalance(price,credit){price=num(price);credit=num(credit);if(price===null||credit===null)return null;if(price<0||credit<0||credit>price)return null;return price-credit;}
const sumKnown=(items)=>items.some(x=>x===null)?null:items.reduce((a,b)=>a+b,0);
function daysBetween(a,b){return Math.max(0,(b-a)/DAY);}
function isMonth(d,m){return d&&d>=m.from&&d<m.to;}
function overlaps(a,b,m){return Math.max(0,(Math.min(+b,+m.to)-Math.max(+a,+m.from))/DAY);}
const validNumber=(n)=>n!==null&&Number.isFinite(n)&&n>=0;
function scheduleChunks(c,capacity,usage,warnings){
  if(c.kind==='transfer')return [];
  const units=num(c.units); if(units===0)return [];
  let active=date(c.active), delivered=date(c.delivered), purchased=date(c.purchased);
  if(c.kind==='opening')return [{...c,units,active:c.active}];
  if(!delivered||!active){warnings.push(`${c.name}: delivery and activation dates are needed to model paid units.`);return [];}
  if(capacity===null)return [{...c,units,active:iso(active)}];
  if(capacity===0){warnings.push(`${c.name}: no installation capacity; ${units} units remain in backlog.`);return [];}
  let remaining=units,chunks=[];
  for(let j=0;remaining>0&&j<600;j++){
    const key=iso(active).slice(0,7);let available=Math.max(0,capacity-(usage[key]||0));let take=Math.min(remaining,available);
    if(take){chunks.push({...c,units:take,active:iso(active)});usage[key]=(usage[key]||0)+take;remaining-=take;}
    if(remaining) active=new Date(Date.UTC(active.getUTCFullYear(),active.getUTCMonth()+1,1));
  }
  if(chunks.length>1||chunks[0]?.active!==c.active)warnings.push(`${c.name}: installation capacity shifts activation across ${chunks.length} monthly cohorts.`);
  if(remaining)warnings.push(`${c.name}: ${remaining} units remain beyond the scheduling limit.`);
  return chunks;
}
export function commercial(s){
 const months=monthWindows(s.start),errors=[],warnings=[],rows=months.map(m=>({...m,purchased:0,delivered:0,hardware:0,activated:0,active:0,service:0,mrr:0,arr:0,unitMonths:0,bookings:0,receipts:0,outflows:0}));
 if(!months.length)return {errors:['Select a start month.'],warnings,rows:[],totals:null,attribution:[]};
 const capacity=num(s.capacity),delay=num(s.delay)??0;
 if(num(s.delay)===null)warnings.push('Decision-delay adjustment is not supplied. Supplied cohort dates are used without an additional shift.');
 if(capacity!==null&&(!validNumber(capacity)||!Number.isInteger(capacity)))errors.push('Installation capacity must be a nonnegative whole number, or blank.');
 if(!validNumber(delay)||!Number.isInteger(delay)||delay>120)errors.push('Decision delay must be a whole number from 0 to 120 months.');
 const seen=new Set();const cohorts=(s.cohorts||[]).map((raw,i)=>{
  const c={...raw,name:raw.name||`Cohort ${i+1}`};
  for(const key of ['units','hardware','rate','newRate','credit'])c[key]=num(c[key]);
  if(!validNumber(c.units)||!Number.isInteger(c.units)||c.units>1000000)errors.push(`${c.name}: enter a whole unit count between 0 and 1,000,000.`);
  for(const key of ['hardware','rate','newRate','credit'])if(c[key]!==null&&!validNumber(c[key]))errors.push(`${c.name}: ${key} must be nonnegative.`);
  if(!c.key?.trim())errors.push(`${c.name}: a unique physical batch ID is required.`);
  else if(seen.has(c.key.trim()))errors.push(`Duplicate physical batch ID ${c.key}. Link JV/partner entities to one cohort; do not duplicate its units.`);else seen.add(c.key.trim());
  if(c.kind==='opening')c.active=iso(months[0].from);
  else if(c.kind!=='transfer')for(const key of ['purchased','delivered','active','end','pauseFrom','pauseTo','rateDate'])if(c[key])c[key]=shiftMonth(c[key],delay);
  if(c.kind==='new'&&c.purchased&&c.delivered&&date(c.purchased)>date(c.delivered))errors.push(`${c.name}: delivery cannot precede purchase.`);
  if(c.kind==='new'&&c.active&&c.delivered&&date(c.active)<date(c.delivered))errors.push(`${c.name}: activation cannot precede delivery.`);
  if(c.end&&c.active&&date(c.end)<=date(c.active))errors.push(`${c.name}: deactivation must follow activation.`);
  if(c.pauseFrom&&c.pauseTo&&date(c.pauseTo)<=date(c.pauseFrom))errors.push(`${c.name}: pause end must follow pause start.`);
  if(Boolean(c.pauseFrom)!==Boolean(c.pauseTo))errors.push(`${c.name}: provide both billable pause dates, or leave both blank.`);
  if(c.rateDate&&c.newRate===null)errors.push(`${c.name}: a dated price change needs its new monthly rate.`);
  if(c.credit!==null&&c.kind==='new'&&c.hardware!==null&&c.credit>c.units*c.hardware)errors.push(`${c.name}: applied pilot credit exceeds the batch purchase value.`);
  if(c.kind==='transfer')warnings.push(`${c.name}: existing kit transfer is excluded from new purchases and activations. Keep its existing subscription in the original cohort.`);
  return c;
 });
 if(errors.length)return {errors,warnings,rows:[],totals:null,attribution:[]};
 let usage={},chunks=[],countsUnknown=false;
 cohorts.filter(c=>c.kind!=='transfer').sort((a,b)=>String(a.active).localeCompare(String(b.active))).forEach(c=>{
  if(c.kind==='new'&&(!c.active||!c.delivered)&&c.units>0)countsUnknown=true;
  chunks.push(...scheduleChunks(c,capacity,usage,warnings));
 });
 if(capacity===null)warnings.push('Unconstrained illustrative schedule: installation capacity is not provided. Delivery dates represent supplied hardware availability, not a verified supply forecast.');
 let unknownPurchase=false,unknownDelivery=false;
 for(const c of cohorts){if(c.kind!=='new')continue;
  if(c.units>0&&!c.purchased){unknownPurchase=true;warnings.push(`${c.name}: purchase date is not provided.`);}
  if(c.units>0&&!c.delivered)unknownDelivery=true;
  for(const r of rows){if(isMonth(date(c.purchased),r)){r.purchased+=c.units;r.hardware=c.units===0?r.hardware:c.hardware===null?null:r.hardware===null?null:r.hardware+c.units*c.hardware;}if(isMonth(date(c.delivered),r))r.delivered+=c.units;}
  for(const key of ['purchased','delivered','active'])if(c[key]&&date(c[key])>=months.at(-1).to)warnings.push(`${c.name}: ${key} falls outside Month 24.`);
 }
 const attributionMap=new Map();
 for(const c of chunks){
  const active=date(c.active),end=date(c.end)||new Date('9999-01-01T00:00:00Z'),pauseFrom=date(c.pauseFrom),pauseTo=date(c.pauseTo),rateDate=date(c.rateDate);
  let finalActive=0;
  for(const r of rows){
   if(c.kind!=='opening'&&isMonth(active,r))r.activated+=c.units;
   const atExit=new Date(+r.to-DAY);let paidExit=active<=atExit&&end>atExit&&!(pauseFrom&&pauseFrom<=atExit&&pauseTo>atExit);
   const paidDays=Math.max(0,overlaps(active,end,r)-(pauseFrom?overlaps(new Date(Math.max(+active,+pauseFrom)),new Date(Math.min(+end,+pauseTo)),r):0));
   r.unitMonths+=paidDays/r.days*c.units;
   if(paidExit){r.active+=c.units;const exitRate=rateDate&&rateDate<=atExit?c.newRate:c.rate;r.mrr=r.mrr===null||exitRate===null?null:r.mrr+c.units*exitRate;}
   if(paidDays>0){
    let value=0;
    const from=Math.max(+active,+r.from),to=Math.min(+end,+r.to);
    for(let t=from;t<to;t+=DAY){if(pauseFrom&&t>=+pauseFrom&&t<+pauseTo)continue;let rate=rateDate&&t>=+rateDate?c.newRate:c.rate;if(rate===null){value=null;break;}value+=rate/r.days*c.units;}
    r.service=r.service===null||value===null?null:r.service+value;
   }
   r.arr=r.mrr===null?null:r.mrr*12;
   if(r.index===24)finalActive=paidExit?c.units:0;
  }
  const bucket=attribution(c);attributionMap.set(bucket,(attributionMap.get(bucket)||0)+finalActive);
  if(active>=months.at(-1).to)warnings.push(`${c.name}: a constrained activation falls outside Month 24.`);
 }
 const noRecords=cohorts.length===0;const complete=Boolean(s.baselineComplete)&&!countsUnknown&&!noRecords;
 const commitmentKnown=Boolean(s.bookingsComplete)&&Boolean(s.bookingDefinition?.trim());
 for(const item of s.commitments||[]){const amount=num(item.amount);if(!date(item.date)||!validNumber(amount)||!item.reference?.trim())errors.push('Every commitment needs a signed date, nonnegative amount and contract reference.');else for(const r of rows)if(isMonth(date(item.date),r))r.bookings+=amount;}
 for(const item of s.cash||[]){const amount=num(item.amount);if(!date(item.date)||!validNumber(amount))errors.push('Every cash entry needs a date and nonnegative amount.');else for(const r of rows)if(isMonth(date(item.date),r))r[item.type==='outflow'?'outflows':'receipts']+=amount;}
 const receiptsComplete=Boolean(s.receiptsComplete),outflowsComplete=Boolean(s.outflowsComplete);
 for(const r of rows){
  if(noRecords||unknownPurchase){r.purchased=null;r.hardware=null;}
  if(noRecords||unknownDelivery)r.delivered=null;
  if(noRecords||countsUnknown)for(const key of ['activated','active','service','mrr','arr','unitMonths'])r[key]=null;
  r.bookings=commitmentKnown?r.bookings:null;r.receipts=receiptsComplete?r.receipts:null;r.outflows=outflowsComplete?r.outflows:null;r.cash=r.receipts===null||r.outflows===null?null:r.receipts-r.outflows;r.partial=!complete;}
 const totalKey=k=>sumKnown(rows.map(r=>r[k]));
 const totals={purchased:noRecords||unknownPurchase?null:totalKey('purchased'),delivered:noRecords||unknownDelivery?null:totalKey('delivered'),hardware:noRecords||unknownPurchase?null:totalKey('hardware'),service:noRecords||countsUnknown?null:totalKey('service'),active:noRecords||countsUnknown?null:rows.at(-1).active,mrr:noRecords||countsUnknown?null:rows.at(-1).mrr,arr:noRecords||countsUnknown?null:rows.at(-1).arr,unitMonths:noRecords||countsUnknown?null:totalKey('unitMonths'),bookings:totalKey('bookings'),receipts:totalKey('receipts'),outflows:totalKey('outflows'),cash:totalKey('cash'),partial:!complete};
 return {errors,warnings:[...new Set(warnings)],rows,totals,attribution:[...attributionMap].map(([label,units])=>({label,units})),chunks};
}
export function roi(s){
 const unavailable=(errors=[],status='not_provided')=>({errors,benefit:null,cost:null,net:null,ratio:null,complete:false,payback:null,paybackStatus:'unavailable',returnBelowZero:false,rows:[],breakEven:null,zeroCost:false,status,deployedUnits:null});
 const keys=['units','months','hardware','rate','extra','minutes','days','hourly','rollout','ramp','workHours'];const a={...s};keys.forEach(k=>a[k]=num(a[k]));const errors=[];
 for(const k of keys)if(a[k]!==null&&!validNumber(a[k]))errors.push(`${k} must be nonnegative.`);
 for(const k of ['units','months','rollout','ramp'])if(a[k]!==null&&!Number.isInteger(a[k]))errors.push(`${k} must be a whole number.`);
 if(a.months!==null&&(a.months<1||a.months>120))errors.push('Choose a horizon between 1 and 120 months.');
 if(a.rollout!==null&&(a.rollout<1||a.rollout>120))errors.push('Rollout must be between 1 and 120 months.');
 if(a.minutes!==null&&a.workHours!==null&&a.minutes>a.workHours*60)errors.push('Recovered minutes cannot exceed operating hours per day.');
 if(a.days!==null&&a.months!==null&&a.days>31*a.months)errors.push('Operating days exceed the selected calendar horizon.');
 if(errors.length)return unavailable(errors,'invalid');
 const deploymentKnown=a.units!==null&&a.months!==null&&a.rollout!==null&&a.ramp!==null;
 if(!deploymentKnown)return unavailable();
 let rows=[],allUnits=0,cumulative=0,hasNegative=false,payback=null;
 const benefitKnown=[a.minutes,a.days,a.hourly].every(x=>x!==null),costKnown=a.hardware!==null&&a.rate!==null;
 for(let m=1;m<=a.months;m++){
  let newUnits=m<=a.rollout?Math.floor(a.units*m/a.rollout)-Math.floor(a.units*(m-1)/a.rollout):0;
  allUnits+=newUnits;
  let eligible=0;for(let prior=1;prior<=Math.min(a.rollout,m);prior++){const n=Math.floor(a.units*prior/a.rollout)-Math.floor(a.units*(prior-1)/a.rollout);if(m>=prior+a.ramp)eligible+=n;}
  const benefit=benefitKnown?eligible*(a.minutes/60)*(a.days/a.months)*a.hourly:null;
  const cost=costKnown?newUnits*a.hardware+allUnits*a.rate+(m===1?(a.extra??0):0):null;
  let net=benefit===null||cost===null?null:benefit-cost;cumulative=net===null||cumulative===null?null:cumulative+net;
  if(m===1&&newUnits*(a.hardware??0)+(a.extra??0)>0)hasNegative=true;
  if(cumulative!==null&&cumulative<0)hasNegative=true;
  if(payback===null&&hasNegative&&cumulative!==null&&cumulative>=0)payback=m;
  rows.push({month:m,newUnits,active:allUnits,eligible,benefit,cost,net,cumulative});
 }
 const benefit=sumKnown(rows.map(r=>r.benefit)),cost=sumKnown(rows.map(r=>r.cost)),net=benefit===null||cost===null?null:benefit-cost,ratio=cost===null||cost===0||benefit===null?null:net/cost;
 const complete=Boolean(a.costComplete)&&a.extra!==null;const permitted=complete&&Boolean(a.timingConfirmed)&&a.benefitType==='cash'&&benefitKnown&&costKnown;
 let returnBelowZero=payback!==null&&rows.slice(payback).some(r=>r.cumulative<0);
 const potentialDays=rows.reduce((total,r)=>total+r.eligible*(a.days??0)/a.months,0);
 const breakEven=cost!==null&&potentialDays>0&&a.hourly>0?cost/(potentialDays*a.hourly)*60:null;
 return {errors,benefit,cost,net,ratio,complete,payback:permitted?payback:null,paybackStatus:!permitted?'unavailable':payback===null?'not_reached':'reached',returnBelowZero,rows,breakEven,zeroCost:cost===0,status:cost===null||benefit===null?'not_provided':complete?'complete':'partial',deployedUnits:allUnits};
}
export function blankCommercial(){return {start:'2027-01',capacity:'',delay:0,baselineComplete:false,cohorts:[],commitments:[],cash:[],bookingsComplete:false,bookingDefinition:'',receiptsComplete:false,outflowsComplete:false,kind:'blank'};}
export function exampleCommercial(){return {...blankCommercial(),kind:'illustrative',baselineComplete:true,cohorts:[{key:'example-batch-100',name:'Illustrative July deployment',kind:'new',units:100,purchased:'2027-07-01',delivered:'2027-07-01',active:'2027-07-01',hardware:13000,rate:250,origin:'candidate',partner:'no',credit:'',end:'',pauseFrom:'',pauseTo:'',rateDate:'',newRate:''}]};}
export function blankRoi(){return {units:'',months:12,hardware:'',rate:'',extra:'',minutes:'',days:'',hourly:'',rollout:1,ramp:0,workHours:8,benefitType:'capacity',costComplete:false,timingConfirmed:false,kind:'blank',beneficiary:'',payer:'',owner:'',subscriptionOwner:''};}
export function exampleRoi(){return {...blankRoi(),kind:'illustrative',units:50,hardware:13000,rate:250,minutes:30,days:250,hourly:100,benefitType:'capacity'};}
