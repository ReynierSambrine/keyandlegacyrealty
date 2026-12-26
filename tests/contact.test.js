const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function renderContact(overrides = {}) {
  let script = fs.readFileSync(path.join(__dirname, "../contact.js"), "utf8");
  for (const [name, value] of Object.entries(overrides)) {
    script = script.replace(new RegExp(`  ${name}: "[^"]*"`), `  ${name}: ${JSON.stringify(value)}`);
  }
  const elements = {};
  for (const name of ["phone", "email", "address", "instagram", "tiktok", "facebook"]) {
    elements[`#contact-${name}`] = { hidden: true };
    elements[`#contact-${name}-pending`] = { hidden: false };
  }
  elements["#contact-map-frame"] = { hidden: true };
  elements["#contact-map-link"] = { hidden: true };
  elements["#contact-map-pending"] = { hidden: false };
  vm.runInNewContext(script, { document: { querySelector: (selector) => elements[selector] } });
  return elements;
}

test("keeps unavailable details and map clearly pending", () => {
  const elements = renderContact({ address: "" });
  assert.equal(elements["#contact-phone"].hidden, true);
  assert.equal(elements["#contact-phone-pending"].hidden, false);
  assert.equal(elements["#contact-email"].href, "mailto:keyandlegacyrealty@gmail.com");
  assert.equal(elements["#contact-map-frame"].src, undefined);
  assert.equal(elements["#contact-map-link"].hidden, true);
  assert.equal(elements["#contact-instagram"].hidden, true);
  assert.equal(elements["#contact-tiktok"].href, "https://www.tiktok.com/@key.legacy.realty");
  assert.equal(elements["#contact-tiktok"].hidden, false);
});

test("shows the company address and links its map", () => {
  const elements = renderContact();
  const address = "3960 Radio Rd, Suite 107, Naples, FL 34104";
  const query = encodeURIComponent(address);
  assert.equal(elements["#contact-address"].textContent, address);
  assert.equal(elements["#contact-map-frame"].src, `https://maps.google.com/maps?q=${query}&output=embed`);
  assert.equal(elements["#contact-map-link"].href, `https://www.google.com/maps/search/?api=1&query=${query}`);
});

test("connects supplied contact details and encodes the address for both maps", () => {
  const elements = renderContact({
    phone: "+1 (555) 123-4567",
    email: "office@example.com",
    address: "123 Main St #2, Miami, FL",
    instagram: "https://www.instagram.com/example/",
    tiktok: "https://www.tiktok.com/@example",
    facebook: "https://www.facebook.com/example/"
  });
  assert.equal(elements["#contact-phone"].href, "tel:+15551234567");
  assert.equal(elements["#contact-phone-pending"].hidden, true);
  assert.equal(elements["#contact-email"].href, "mailto:office@example.com");
  assert.equal(elements["#contact-address"].textContent, "123 Main St #2, Miami, FL");
  const query = encodeURIComponent("123 Main St #2, Miami, FL");
  assert.equal(elements["#contact-map-frame"].src, `https://maps.google.com/maps?q=${query}&output=embed`);
  assert.equal(elements["#contact-map-link"].href, `https://www.google.com/maps/search/?api=1&query=${query}`);
  assert.equal(elements["#contact-map-pending"].hidden, true);
  for (const name of ["instagram", "tiktok", "facebook"]) {
    assert.equal(elements[`#contact-${name}`].hidden, false);
    assert.equal(elements[`#contact-${name}-pending`].hidden, true);
  }
});
