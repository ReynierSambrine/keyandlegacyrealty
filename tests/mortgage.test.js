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
  const numericInputs = {
    price: elements["#purchase-price"],
    down: elements["#down-payment"],
    percent: elements["#down-percent"],
    rate: { value: "5" },
    taxes: { value: "0" },
    hoa: { value: "0" },
    pmi: { value: "0" },
    insurance: { value: "0" }
  };
  const termInputs = ["15", "20", "30", "40"].map((value) => ({ value, checked: value === "30" }));
  const data = {};
  for (const [name, input] of Object.entries(numericInputs)) {
    Object.defineProperty(data, name, {
      get: () => input.value,
      set: (value) => { input.value = value; }
    });
  }
  Object.defineProperty(data, "term", {
    get: () => termInputs.find((input) => input.checked)?.value ?? null,
    set: (value) => termInputs.forEach((input) => { input.checked = input.value === value; })
  });
  elements["#mortgage-form"].querySelectorAll = (selector) =>
    selector === 'input[type="number"]' ? Object.values(numericInputs) : termInputs;
  elements["#mortgage-form"].querySelector = (selector) => {
    if (selector === 'input[name="term"][value="30"]') {
      return {
        set checked(value) {
          if (value) data.term = "30";
        }
      };
    }
    return null;
  };
  class FormData {
    get(key) {
      return data[key];
    }
  }
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../mortgage.js"), "utf8"), {
    document: { querySelector: (selector) => elements[selector] },
    FormData,
    Intl,
    setTimeout
  });
  const trigger = (selector, event) => {
    let prevented = false;
    elements[selector].listeners[event]({ preventDefault() { prevented = true; } });
    return prevented;
  };
  return { elements, data, numericInputs, termInputs, trigger };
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

test("reset clears all inputs, validation and calculated results", () => {
  const { elements, data, numericInputs, termInputs, trigger } = createCalculator();
  Object.assign(data, { price: "300000", down: "60000", percent: "20", rate: "5", term: "40", taxes: "1200", insurance: "600", hoa: "100", pmi: "50" });
  trigger("#mortgage-form", "submit");
  assert.notEqual(elements["#result-total"].textContent, "$0.00");
  elements["#down-payment"].value = "500000";
  trigger("#down-payment", "input");
  assert.ok(elements["#down-payment"].validationMessage);

  assert.equal(trigger("#mortgage-form", "reset"), true);
  for (const input of Object.values(numericInputs)) assert.equal(input.value, "0");
  for (const input of termInputs) assert.equal(input.checked, input.value === "30");
  assert.equal(elements["#down-payment"].validationMessage, "");
  for (const result of ["principal", "taxes", "hoa", "pmi", "insurance", "total"]) {
    assert.equal(elements[`#result-${result}`].textContent, "$0.00");
  }
  assert.equal(elements["#monthly-total"].textContent, "$0.00");
  assert.equal(elements[".payment-chart"].style.background, "#d9d8d0");

  Object.assign(data, { price: "180000", down: "0", rate: "0" });
  trigger("#mortgage-form", "submit");
  assert.equal(elements["#result-total"].textContent, "$500.00");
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
