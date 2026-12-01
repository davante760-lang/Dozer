import {targetGroups,targetCompanies} from './targets.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list = items => `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;

function companyButton(company) {
  return `<button type="button" class="target-company" data-company="${esc(company.id)}" aria-haspopup="dialog" aria-label="Why I would target ${esc(company.name)}"><span class="target-logo ${company.logoTheme==='dark'?'target-logo-dark':''}"><img src="${esc(company.logo)}" alt="" loading="eager"></span><span class="target-company-name">${esc(company.name)}</span></button>`;
}

function rateComparison(company) {
  if (!company.rate) return '';
  const rate = company.rate;
  const maximum = Math.max(1, Math.ceil(Math.max(rate.earlier, rate.later)));
  return `<section class="target-rate"><div class="target-section-heading"><h3>The change in reported rates</h3><span>Company reports</span></div><p>Recordable incidents per 200,000 hours worked.</p><div class="target-rate-rows">${[[rate.earlierYear,rate.earlier],[rate.laterYear,rate.later]].map(([year,number])=>`<div class="target-rate-row"><span>${esc(year)}</span><div class="target-rate-track"><span style="width:${100 * number / maximum}%"></span></div><strong>${Number(number).toFixed(2)}</strong></div>`).join('')}</div><div class="target-rate-scale"><span>0</span><span>${maximum.toFixed(2)}</span></div><p class="target-rate-scope">${esc(rate.scope)}. These are not matched OSHA jobsite records.</p></section>`;
}

function profileHTML(company) {
  return `<div class="target-dialog-top"><div class="target-dialog-brand"><span class="target-dialog-logo ${company.logoTheme==='dark'?'target-logo-dark':''}"><img src="${esc(company.logo)}" alt=""></span><div><p class="eyebrow">${esc(company.tag)}</p><h2 id="target-dialog-title">${esc(company.name)}</h2><p class="target-region">${esc(company.region)}</p></div></div><button type="button" class="btn subtle" data-close-target aria-label="Close company details">Close</button></div>
  <div class="target-dialog-content"><p class="target-summary">${esc(company.summary)}</p>
  ${rateComparison(company)}
  <div class="target-facts">${company.facts.map(fact=>`<section><span class="target-fact-label">${esc(fact.label)}</span><strong>${esc(fact.value)}</strong><p>${esc(fact.detail)}</p>${fact.date?`<small>${esc(fact.date)}</small>`:''}</section>`).join('')}</div>
  <section class="target-detail-section"><h3>Why I would target them</h3><p>${esc(company.why)}</p></section>
  <div class="target-conversation"><section><h3>Who I would approach</h3>${list(company.buyers)}</section><section><h3>How I would start</h3><blockquote>“${esc(company.opener)}”</blockquote></section></div>
  <section class="target-next-step"><span>My next step</span><p>${esc(company.nextStep)}</p></section>
  <p class="target-caveat"><strong>Still to confirm:</strong> ${esc(company.caveat)}</p>
  <details class="target-reading"><summary>Read the details</summary><div><p class="target-reading-note">Public company information checked December 1, 2026.</p>${company.links.map(link=>`<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(link.label)}</span><small>${esc(link.date)}</small></a>`).join('')}</div></details>
  </div>`;
}

export function mountAccounts(root) {
  root.innerHTML = `<div class="target-page"><header class="target-heading"><p class="eyebrow">New customers only</p><h1>Four ways I’d find new customers.</h1><p>Click a company to see why I would target it.</p></header><section class="target-groups" aria-label="Four ways to find new customers">${targetGroups.map(group=>`<article class="target-group" data-target-group="${esc(group.id)}"><div class="target-group-intro"><h2>${esc(group.title)}</h2><p>${esc(group.description)}</p></div><div class="target-company-list">${targetCompanies.filter(company=>company.group===group.id).map(companyButton).join('')}</div>${group.note?`<p class="target-group-note">${esc(group.note)}</p>`:''}${group.id==='rates'?'<a class="target-method-link" href="https://www.osha.gov/itadata" target="_blank" rel="noopener noreferrer">OSHA annual injury data</a>':''}</article>`).join('')}</section><p class="target-shared-note">Research candidates. I’d check Dozer’s customer list before outreach.</p><dialog class="target-dialog" aria-labelledby="target-dialog-title"></dialog></div>`;
  const dialog = root.querySelector('.target-dialog');
  let opener = null;
  let activeHash = null;
  let disposed = false;
  const close = () => { if(dialog.open) dialog.close(); };
  const open = (company, button) => {
    opener = button || root.querySelector(`[data-company="${company.id}"]`);
    dialog.innerHTML = profileHTML(company);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('research-modal-open');
    activeHash=`#accounts?company=${encodeURIComponent(company.id)}`;
    history.replaceState(history.state,'',activeHash);
    dialog.querySelector('[data-close-target]').focus({preventScroll:true});
  };
  root.querySelector('.target-groups').addEventListener('click',event=>{
    const button=event.target.closest('[data-company]');
    if(!button)return;
    const company=targetCompanies.find(item=>item.id===button.dataset.company);
    if(company)open(company,button);
  });
  dialog.addEventListener('click',event=>{
    if(event.target.closest('[data-close-target]'))return close();
    if(event.target!==dialog)return;
    const bounds=dialog.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)close();
  });
  dialog.addEventListener('close',()=>{
    document.body.classList.remove('research-modal-open');
    if(disposed)return;
    if(location.hash===activeHash)history.replaceState(history.state,'','#accounts');
    activeHash=null;
    if(opener?.isConnected)opener.focus({preventScroll:true});
  });
  const selected = new URLSearchParams(location.hash.split('?')[1]||'').get('company');
  const selectedCompany = targetCompanies.find(company=>company.id===selected);
  if(selectedCompany)open(selectedCompany);
  return () => {disposed=true;close();document.body.classList.remove('research-modal-open');};
}
