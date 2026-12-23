const mortgageForm = document.querySelector("#mortgage-form");
const priceInput = document.querySelector("#purchase-price");
const downInput = document.querySelector("#down-payment");
const percentInput = document.querySelector("#down-percent");
const downError = document.querySelector("#down-error");
const paymentChart = document.querySelector(".payment-chart");
const languageSelect = document.querySelector("#language");
let mortgageResult;

function validateDownPayment() {
  const tooLarge = priceInput.value !== "" && downInput.value !== "" &&
    downInput.valueAsNumber > priceInput.valueAsNumber;
  downInput.setCustomValidity(tooLarge ? downError.textContent : "");
}

function roundTo(value, digits) {
  const scale = 10 ** digits;
  return Math.round((value + Number.EPSILON) * scale) / scale;
}

function updateDownFromPercent() {
  if (priceInput.value !== "" && percentInput.value !== "" &&
      Number.isFinite(priceInput.valueAsNumber) && Number.isFinite(percentInput.valueAsNumber)) {
    downInput.value = roundTo(priceInput.valueAsNumber * percentInput.valueAsNumber / 100, 2);
  }
  validateDownPayment();
}

priceInput.addEventListener("input", updateDownFromPercent);
percentInput.addEventListener("input", updateDownFromPercent);
downInput.addEventListener("input", () => {
  if (priceInput.valueAsNumber > 0 && downInput.value !== "" && Number.isFinite(downInput.valueAsNumber)) {
    percentInput.value = roundTo(downInput.valueAsNumber / priceInput.valueAsNumber * 100, 4);
  }
  validateDownPayment();
});

function calculateMortgage() {
  const data = new FormData(mortgageForm);
  const loan = Number(data.get("price")) - Number(data.get("down"));
  const rate = Number(data.get("rate")) / 100 / 12;
  const months = Number(data.get("term")) * 12;
  const principal = months === 0 ? 0 :
    rate === 0 ? loan / months : loan * rate / -Math.expm1(-months * Math.log1p(rate));
  return {
    taxes: roundTo(Number(data.get("taxes")) / 12, 2),
    hoa: roundTo(Number(data.get("hoa")), 2),
    pmi: roundTo(Number(data.get("pmi")), 2),
    insurance: roundTo(Number(data.get("insurance")) / 12, 2),
    principal: roundTo(principal, 2)
  };
}

function renderMortgage() {
  const locale = { es: "es-US", en: "en-US", it: "it-IT" }[languageSelect.value];
  const currency = new Intl.NumberFormat(locale, { style: "currency", currency: "USD" });
  const colors = {
    taxes: "#8c27d5",
    hoa: "#307ddd",
    pmi: "#42a82d",
    insurance: "#efa914",
    principal: "#ec292b"
  };
  const total = Object.values(mortgageResult).reduce((sum, amount) => sum + amount, 0);
  const segments = [];
  let position = 0;

  Object.entries(mortgageResult).forEach(([key, amount]) => {
    document.querySelector(`#result-${key}`).textContent = currency.format(amount);
    const next = position + (total ? amount / total * 100 : 0);
    segments.push(`${colors[key]} ${position}% ${next}%`);
    position = next;
  });
  document.querySelector("#monthly-total").textContent = currency.format(total);
  document.querySelector("#result-total").textContent = currency.format(total);
  paymentChart.style.background = total ? `conic-gradient(${segments.join(", ")})` : "#d9d8d0";
}

mortgageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  validateDownPayment();
  if (!mortgageForm.reportValidity()) return;
  mortgageResult = calculateMortgage();
  renderMortgage();
});

mortgageForm.addEventListener("reset", (event) => {
  event.preventDefault();
  mortgageForm.querySelectorAll('input[type="number"]').forEach((input) => { input.value = "0"; });
  mortgageForm.querySelectorAll('input[type="radio"]').forEach((input) => { input.checked = false; });
  validateDownPayment();
  mortgageResult = calculateMortgage();
  renderMortgage();
});

languageSelect.addEventListener("change", () => {
  validateDownPayment();
  renderMortgage();
});

mortgageResult = calculateMortgage();
renderMortgage();
