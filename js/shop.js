/* =========================================================
   shop.js — builds the product cards on products.html
   ========================================================= */

function productImage(p) {
  // If you add a real photo, put  photo: "images/products/a2-milk.jpg"  in data.js
  const src = p.photo || "images/icons/" + p.icon + ".svg";
  return `<img src="${src}" alt="${pName(p)}" loading="lazy">`;
}

function productCard(p) {
  const v0 = p.variants[0];
  const options = p.variants.map(v =>
    `<option value="${v.id}">${t(v.label)} — ${rupees(v.price)} / ${v.per === 1000 ? tUnit("kg") : tUnit(v.unit)}</option>`
  ).join("");

  let soldOut = false, limitedNote = "";
  if (p.isMilk && milkLeft() <= 0) soldOut = true;
  if (p.id === "seempal") {
    const left = seempalLeft();
    soldOut = left <= 0;
    limitedNote = left > 0
      ? `<p class="limited-note">🔥 ${tf("portionsLeft", { n: left })}</p>`
      : `<p class="limited-note">Not available right now — check back after the next calving!</p>`;
  }

  return `
  <article class="product-card ${p.isLimited ? "special" : ""}" data-id="${p.id}" data-cat="${p.category}">
    <div class="product-img">${productImage(p)}${p.badge ? `<span class="badge">${t(p.badge)}</span>` : ""}</div>
    <div class="product-body">
      <h3>${pName(p)}</h3>
      <p class="tamil" data-notr>${LANG === "ta" ? p.name : p.tamil}</p>
      <p class="desc">${t(p.desc)}</p>
      ${limitedNote}
      <label class="field-label">${t(p.variantLabel)}
        <select class="variant">${options}</select>
      </label>
      <div class="qty-row">
        <div class="qty" aria-label="Quantity">
          <button type="button" class="minus" aria-label="Less">−</button>
          <input type="number" class="qty-input" value="${v0.min}" min="${v0.min}" step="${v0.step}" aria-label="Quantity">
          <span class="unit">${tUnit(v0.unit)}</span>
          <button type="button" class="plus" aria-label="More">+</button>
        </div>
        <div class="line-price">${rupees(linePrice(v0, v0.min))}</div>
      </div>
      <div class="card-actions">
        <button class="btn btn-cta add" ${soldOut ? "disabled" : ""}>${t(soldOut ? "Sold out" : "Add to cart")}</button>
        <button class="btn btn-green buy" ${soldOut ? "disabled" : ""}>${t("Buy now")}</button>
      </div>
    </div>
  </article>`;
}

function wireCard(card) {
  const p = getProduct(card.dataset.id);
  const sel = $(".variant", card), input = $(".qty-input", card);
  const unit = $(".unit", card), price = $(".line-price", card);
  const variant = () => getVariant(p, sel.value);

  const refresh = () => {
    const v = variant();
    let q = parseFloat(input.value);
    if (isNaN(q) || q < v.min) q = v.min;
    q = Math.round(q / v.step) * v.step || v.min;   // keep to valid steps
    input.value = q;
    unit.textContent = tUnit(v.unit);
    price.textContent = rupees(linePrice(v, q));
  };
  sel.addEventListener("change", () => {
    const v = variant(); input.min = v.min; input.step = v.step; input.value = v.min; refresh();
  });
  input.addEventListener("change", refresh);
  $(".plus", card).onclick = () => { input.value = parseFloat(input.value) + variant().step; refresh(); };
  $(".minus", card).onclick = () => { input.value = parseFloat(input.value) - variant().step; refresh(); };

  $(".add", card).onclick = () => addToCart(p.id, sel.value, parseFloat(input.value));
  $(".buy", card).onclick = () => { if (addToCart(p.id, sel.value, parseFloat(input.value))) location.href = "cart.html"; };
}

function renderShop() {
  const grid = $("#productGrid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.map(productCard).join("");
  $$(".product-card", grid).forEach(wireCard);

  // category tabs
  const tabs = $("#categoryTabs");
  tabs.innerHTML = CATEGORIES.map(c => `<button class="tab" data-cat="${c.id}">${t(c.label)}</button>`).join("");
  const select = (cat) => {
    $$(".tab", tabs).forEach(t => t.classList.toggle("active", t.dataset.cat === cat));
    $$(".product-card", grid).forEach(c => c.hidden = !(cat === "all" || c.dataset.cat === cat));
  };
  tabs.addEventListener("click", e => { if (e.target.dataset.cat) { select(e.target.dataset.cat); history.replaceState(null, "", "#" + e.target.dataset.cat); } });
  const start = location.hash.slice(1);
  select(CATEGORIES.some(c => c.id === start) ? start : "all");
}

document.addEventListener("DOMContentLoaded", renderShop);
