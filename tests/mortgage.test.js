const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function createCalculator() {
  const elements = {};
  const values = {
    "#purchase-price": "429000",
    "#down-payment": "85800",
    "#down-percent": "20",
    "#down-error": "El pago inicial no puede superar el precio de compra.",
    "#language": "en"
  };
  for (const selector of [
    "#mortgage-form", "#purchase-price", "#down-payment", "#down-percent",
    "#down-error", ".payment-chart", "#language", "#monthly-total",
    "#result-total", "#result-principal", "#result-taxes", "#result-hoa",
    "#result-pmi", "#result-insurance"
  ]) {
    elements[selector] = {
      value: values[selector] || "",
      textContent: values[selector] || "",
      style: {},
      listeners: {},
      get valueAsNumber() { return this.value === "" ? NaN : Number(this.value); },
      addEventListener(event, listener) { this.listeners[event] = listener; },
      setCustomValidity(message) { this.validationMessage = message; },
      reportValidity() { return !elements["#down-payment"].validationMessage; }
    };
  }
  const data = { price: "429000", down: "85800", rate: "5", term: "30", taxes: "0", hoa: "0", pmi: "0", insurance: "0" };
  class FormData {
    get(key) {
      if (key === "price") return elements["#purchase-price"].value;
      if (key === "down") return elements["#down-payment"].value;
      return data[key];
    }
  }
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../mortgage.js"), "utf8"), {
    document: { querySelector: (selector) => elements[selector] },
    FormData,
    Intl,
    setTimeout
  });
  const trigger = (selector, event) => elements[selector].listeners[event]({ preventDefault() {} });
  return { elements, data, trigger };
}

test("calculates fixed-rate payments and optional monthly costs", () => {
  const { elements, data, trigger } = createCalculator();
  assert.equal(elements["#result-principal"].textContent, "$1,842.37");
  Object.assign(data, { rate: "0", taxes: "1200", insurance: "600", hoa: "100", pmi: "50" });
  trigger("#mortgage-form", "submit");
  assert.equal(elements["#result-principal"].textContent, "$953.33");
  assert.equal(elements["#result-taxes"].textContent, "$100.00");
  assert.equal(elements["#result-insurance"].textContent, "$50.00");
  assert.equal(elements["#result-total"].textContent, "$1,253.33");
});

test("supports a 40-year loan term while preserving the 30-year default", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  assert.match(html, /name="term" value="30" checked/);
  assert.match(html, /name="term" value="40"/);

  const { elements, data, trigger } = createCalculator();
  data.term = "40";
  trigger("#mortgage-form", "submit");
  assert.equal(elements["#result-principal"].textContent, "$1,654.90");
});

test("recalculates after the browser restores the form on reset", async () => {
  const { elements, data, trigger } = createCalculator();
  data.term = "40";
  trigger("#mortgage-form", "submit");
  assert.equal(elements["#result-total"].textContent, "$1,654.90");

  trigger("#mortgage-form", "reset");
  data.term = "30";
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(elements["#result-total"].textContent, "$1,842.37");
});

test("synchronizes down payment and percentage and rejects overpayment", () => {
  const { elements, trigger } = createCalculator();
  elements["#down-percent"].value = "10";
  trigger("#down-percent", "input");
  assert.equal(elements["#down-payment"].value, 42900);
  elements["#down-payment"].value = "500000";
  trigger("#down-payment", "input");
  assert.ok(elements["#down-payment"].validationMessage);
  trigger("#mortgage-form", "submit");
  assert.equal(elements["#result-total"].textContent, "$1,842.37");
  elements["#down-payment"].value = "429000";
  trigger("#down-payment", "input");
  assert.equal(elements["#down-percent"].value, 100);
  trigger("#mortgage-form", "submit");
  assert.equal(elements["#result-total"].textContent, "$0.00");
});
