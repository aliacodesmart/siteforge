const siteType = document.getElementById('siteType');
const featureInputs = document.querySelectorAll('.feature');
const totalEl = document.getElementById('estimatedTotal');
const inlineEstimateEl = document.getElementById('inlineEstimate');
const estimateSummaryEl = document.getElementById('estimateSummary');
const priceBreakdownEl = document.getElementById('priceBreakdown');
const estimatedPriceField = document.getElementById('estimatedPriceField');

const basePrices = {
  starter: { price: 600, label: 'Starter website ' },
  business: { price: 1200, label: 'Professional Buisness Website' },
  custom: { price: 2000, label: 'Fully Custom website ' }
};
//This is an estimated price. Final price may vary depending on project complexity.

function currency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function updateEstimate() {
  const selectedType = siteType.value || 'starter';
  let total = basePrices[selectedType].price;
  const rows = [`<div class="row"><span>${basePrices[selectedType].label}</span><strong>${currency(basePrices[selectedType].price)}</strong></div>`];
  const selectedLabels = [];

  featureInputs.forEach((input) => {
    if (input.checked) {
      const amount = Number(input.value);
      total += amount;
      selectedLabels.push(input.dataset.label);
      rows.push(`<div class="row"><span>${input.dataset.label}</span><strong>${currency(amount)}</strong></div>`);
    }
  });

  totalEl.textContent = currency(total);
  inlineEstimateEl.textContent = currency(total);
  estimatedPriceField.value = currency(total);
  estimateSummaryEl.textContent = selectedLabels.length
    ? `${basePrices[selectedType].label} plus ${selectedLabels.join(', ')}.`
    : `${basePrices[selectedType].label}.`;
  priceBreakdownEl.innerHTML = rows.join('');
}

siteType.addEventListener('change', updateEstimate);
featureInputs.forEach((input) => input.addEventListener('change', updateEstimate));
updateEstimate();
