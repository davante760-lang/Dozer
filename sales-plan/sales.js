
export function mountSales(root,data){
  root.classList.add('sales-page');
  root.innerHTML=`
    <section class="sales-slide" aria-labelledby="sales-title">
      <header class="sales-slide-heading"><span class="eyebrow">Winning new customers</span><h1 id="sales-title">Find a problem. Prove it. <br><em>Earn an order.</em></h1><p>I would start with one jobsite, one problem and the person who can buy.</p></header>
      <div class="sales-steps">
        <article><span class="sales-step-label">Find</span><h2>Find the problem <br>and buyer.</h2><p>Ask what needs to improve, who controls the machine and who can approve a purchase.</p></article>
        <article><span class="sales-step-label">Test</span><h2>Test one <br>machine.</h2><p>Agree what success looks like. Review results weekly with the customer and fix issues quickly.</p></article>
        <article><span class="sales-step-label">Grow</span><h2>Earn the <br>first order.</h2><p>If the test works, ask for a small order. Expand after the customer sees value.</p></article>
      </div>
      <p class="sales-example">Planning example: 5–10 kits, depending on results, budget and installation.</p>
    </section>
    <details class="sales-conversation-detail"><summary>How I would start the conversation</summary><div>
      <blockquote>“I’d like to understand one equipment problem at your jobsite. If we can agree what a useful result looks like, we can decide whether a small test makes sense.”</blockquote>
      <h2>Four questions I would ask</h2>
      <ul><li>What is hard to see, measure or improve today?</li><li>Which machine could we test, and who controls it?</li><li>Who needs to see the results before buying?</li><li>What result would make a first order worthwhile?</li></ul>
      <p><strong>At the end:</strong> agree an order the customer will fund, extend for one specific unanswered question with a new date, or stop. A successful test alone is not a purchase.</p>
      <p class="sales-offer-note"><strong>Public pilot offer:</strong> one machine for 45 days, $2,500 credited toward purchase. Public offer noted November 25, 2026. Confirm current terms, the start date and any extra charges.</p>
      <p class="sales-offer-note">The 5–10-kit order is my planning example, not an approved Dozer package. The order should match the proven use, available budget and installation capacity.</p>
    </div></details>
  `;
  return ()=>root.classList.remove('sales-page');
}
