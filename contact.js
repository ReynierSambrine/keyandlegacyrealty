const contact = {
  phone: "239 200 7005",
  email: "keyandlegacyrealty@gmail.com",
  address: "3960 Radio Rd, Suite 107, Naples, FL 34104",
  instagram: "",
  tiktok: "https://www.tiktok.com/@key.legacy.realty",
  facebook: ""
};

function showContactLink(name, value, href) {
  const link = document.querySelector(`#contact-${name}`);
  const pending = document.querySelector(`#contact-${name}-pending`);
  if (!value) {
    link.hidden = true;
    pending.hidden = false;
    return;
  }
  link.href = href;
  if (name === "phone" || name === "email") link.textContent = value;
  link.hidden = false;
  pending.hidden = true;
}

showContactLink("phone", contact.phone, `tel:${contact.phone.replace(/[^\d+]/g, "")}`);
showContactLink("email", contact.email, `mailto:${contact.email}`);
for (const name of ["instagram", "tiktok", "facebook"]) {
  showContactLink(name, contact[name], contact[name]);
}

if (contact.address) {
  const address = document.querySelector("#contact-address");
  const map = document.querySelector("#contact-map-frame");
  const link = document.querySelector("#contact-map-link");
  const query = encodeURIComponent(contact.address);
  address.textContent = contact.address;
  address.hidden = false;
  document.querySelector("#contact-address-pending").hidden = true;
  map.src = `https://maps.google.com/maps?q=${query}&output=embed`;
  map.hidden = false;
  link.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
  link.hidden = false;
  document.querySelector("#contact-map-pending").hidden = true;
}
