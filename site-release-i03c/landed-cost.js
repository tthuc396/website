const costFields = [
  ['product', 'Product'],
  ['freight', 'Packing, freight and insurance'],
  ['duties', 'Duties and taxes'],
  ['fees', 'Brokerage, port and handling fees'],
  ['delivery', 'Inland delivery']
];

export function renderLandedCostCalculator() {
  return `<section class="seo-guide-section landed-cost-calculator" id="landed-cost-calculator">
    <h2>Estimate to the agreed handoff</h2>
    <p>Add each separate cost in USD. Use your own quotes and broker estimates. Leave charges already included elsewhere blank.</p>
    <div class="landed-cost-inputs">
      ${costFields.map(([id, label]) => `<label for="landed-${id}">${label}<input id="landed-${id}" type="number" min="0" max="999999999.99" step="0.01" inputmode="decimal"></label>`).join('')}
      <label for="landed-units">Units (optional)<input id="landed-units" type="number" min="1" max="999999999" step="1" inputmode="numeric"></label>
    </div>
    <p><button type="button" class="btn" data-calculate-landed-cost>Calculate estimate</button></p>
    <output id="landed-cost-result" aria-live="polite">Enter at least one cost to calculate a total.</output>
    <p class="fine">Total = product + packing, freight and insurance + duties and taxes + brokerage, port and handling fees + inland delivery. Average per unit = total ÷ units.</p>
    <noscript><p>The calculator requires JavaScript. You can use the formula above to estimate manually.</p></noscript>
  </section>`;
}

globalThis.document?.addEventListener('click', event => {
  const button = event.target.closest('[data-calculate-landed-cost]');
  if (!button) return;

  const costs = costFields.map(([id]) => document.getElementById(`landed-${id}`));
  const units = document.getElementById('landed-units');
  const output = document.getElementById('landed-cost-result');
  const invalid = [...costs, units].find(input => !input.validity.valid);
  if (invalid) {
    output.textContent = 'Check the highlighted amount or enter a whole number of units.';
    invalid.reportValidity();
    return;
  }
  if (costs.every(input => input.value === '')) {
    output.textContent = 'Enter at least one cost to calculate a total.';
    costs[0].focus();
    return;
  }

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const totalCents = costs.reduce((sum, input) => sum + Math.round(Number(input.value) * 100), 0);
  const total = totalCents / 100;
  const average = units.value ? ` Average per unit: ${currency.format(total / Number(units.value))}.` : '';
  output.textContent = `Estimated landed cost: ${currency.format(total)}.${average}`;
});
