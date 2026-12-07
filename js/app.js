/* =========================================================
   app.js — shared code used on every page
   (cart, sign-in, stock, menu, small helpers)
   ========================================================= */

/* ---------- small helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const todayKey = () => new Date().toISOString().slice(0, 10);

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch (e) { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
}

function getProduct(id) { return PRODUCTS.find(p => p.id === id); }
function getVariant(p, vid) { return p.variants.find(v => v.id === vid) || p.variants[0]; }
function linePrice(v, qty) { return (qty / v.per) * v.price; }
function qtyText(v, qty) {
  if (v.unit === "g" && qty >= 1000) return (qty / 1000) + " " + tUnit("kg");
  if (["jar", "pack", "portion", "bottle", "load"].includes(v.unit)) return qty + " × " + tUnit(v.unit, qty);
  return qty + " " + tUnit(v.unit);
}

/* ---------- daily stock (milk litres + seempal portions) ---------- */
function getStock() {
  const s = load("vf_stock", null);
  if (!s || s.date !== todayKey()) {
    const fresh = { date: todayKey(), milkUsed: 0, seempalUsed: 0 };
    save("vf_stock", fresh);
    return fresh;
  }
  return s;
}
function milkLeft() { return Math.max(0, FARM.dailyMilkLitres - getStock().milkUsed); }
function seempalLeft() { return Math.max(0, FARM.seempalPerDay - getStock().seempalUsed); }
function useStock(milkL, seempal) {
  const s = getStock();
  s.milkUsed += milkL; s.seempalUsed += seempal;
  save("vf_stock", s);
}

/* ---------- cart ---------- */
function getCart() { return load("vf_cart", []); }
function saveCart(c) { save("vf_cart", c); updateCartBadge(); }
function cartMilkLitres(cart = getCart()) {
  return cart.filter(i => getProduct(i.pid)?.isMilk).reduce((s, i) => s + i.qty, 0);
}
function cartSeempal(cart = getCart()) {
  return cart.filter(i => i.pid === "seempal").reduce((s, i) => s + i.qty, 0);
}
function cartTotal(cart = getCart()) {
  return cart.reduce((s, i) => {
    const p = getProduct(i.pid); return s + linePrice(getVariant(p, i.vid), i.qty);
  }, 0);
}

/* returns true if added, otherwise shows the reason */
function addToCart(pid, vid, qty) {
  const p = getProduct(pid);
  const cart = getCart();
  if (p.isMilk && cartMilkLitres(cart) + qty > milkLeft()) {
    showToast(milkLeft() <= 0
      ? t("Unfortunately our milk for today has been sold out. We hope to serve you tomorrow!")
      : tf("milkOnly", { n: milkLeft() - cartMilkLitres(cart) }), "warn");
    return false;
  }
  if (pid === "seempal" && cartSeempal(cart) + qty > seempalLeft()) {
    showToast(tf("seempalOnly", { n: Math.max(0, seempalLeft() - cartSeempal(cart)) }), "warn");
    return false;
  }
  const existing = cart.find(i => i.pid === pid && i.vid === vid);
  if (existing) existing.qty += qty; else cart.push({ pid, vid, qty });
  saveCart(cart);
  showToast(tf("added", { name: pName(p) }), "ok");
  return true;
}

function updateCartBadge() {
  const n = getCart().length;
  $$(".cart-count").forEach(b => { b.textContent = n; b.hidden = n === 0; });
}

/* ---------- user / sign in ---------- */
function getUser() { return load("vf_user", null); }
function setUser(u) { save("vf_user", u); renderUserButton(); }

function renderUserButton() {
  const btn = $("#signinBtn");
  if (!btn) return;
  const u = getUser();
  btn.textContent = u ? tf("hi", { name: u.name.split(" ")[0] }) : t("Sign in");
  btn.classList.toggle("signed-in", !!u);
}

function buildSigninModal() {
  const wrap = document.createElement("div");
  wrap.className = "modal-backdrop";
  wrap.id = "signinModal";
  wrap.hidden = true;
  wrap.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="signinTitle">
      <button class="modal-close" type="button" aria-label="Close">&times;</button>
      <img src="images/logo-icon.webp" alt="" class="modal-logo">
      <h2 id="signinTitle">Welcome to Abi Farms</h2>
      <p class="muted">Sign in once with your phone number so we can deliver to you quickly.</p>
      <form id="signinForm" novalidate>
        <label>Your name<input name="name" required placeholder="e.g. Priya"></label>
        <label>Mobile number
          <div class="phone-input"><span>+91</span><input name="phone" required inputmode="numeric" maxlength="10" placeholder="10-digit number"></div>
        </label>
        <label>Primary home address<textarea name="address" rows="2" required placeholder="House no, street, area, town"></textarea></label>
        <p class="form-error" hidden></p>
        <button class="btn btn-cta btn-block" type="submit">Sign in &amp; continue</button>
        <button class="btn btn-link btn-block signout" type="button" hidden>Sign out</button>
      </form>
    </div>`;
  document.body.appendChild(wrap);

  const form = $("#signinForm");
  const close = () => { wrap.hidden = true; };
  $(".modal-close", wrap).onclick = close;
  wrap.addEventListener("click", e => { if (e.target === wrap) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const err = $(".form-error", form);
    data.name = data.name.trim(); data.address = data.address.trim(); data.phone = data.phone.trim();
    if (!data.name) return showErr(err, t("Please enter your name."));
    if (!/^[6-9]\d{9}$/.test(data.phone)) return showErr(err, t("Please enter a valid 10-digit mobile number."));
    if (data.address.length < 8) return showErr(err, t("Please enter your full address."));
    err.hidden = true;
    setUser(data);
    close();
    showToast(tf("welcome", { name: data.name }), "ok");
    document.dispatchEvent(new Event("vf:user"));
  });
  $(".signout", form).onclick = () => {
    localStorage.removeItem("vf_user"); renderUserButton(); close();
    showToast(t("Signed out."));
    document.dispatchEvent(new Event("vf:user"));
  };
}
function showErr(el, msg) { el.textContent = msg; el.hidden = false; }

function openSignin() {
  const wrap = $("#signinModal");
  const form = $("#signinForm");
  const u = getUser();
  if (u) { form.name.value = u.name; form.phone.value = u.phone; form.address.value = u.address; }
  $(".signout", form).hidden = !u;
  wrap.hidden = false;
  setTimeout(() => form.name.focus(), 50);
}

/* ---------- toast message ---------- */
function showToast(msg, type = "") {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg;
  t.className = "show " + type;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.className = ""; }, 3200);
}

/* ---------- milk availability bar (any element with class .stock-widget) ---------- */
function renderStockWidgets() {
  $$(".stock-widget").forEach(w => {
    const left = milkLeft();
    const pct = (left / FARM.dailyMilkLitres) * 100;
    w.innerHTML = left > 0
      ? `<div class="stock-top">${tf("stockLeft", { left, total: FARM.dailyMilkLitres })}</div>
         <div class="stock-bar"><span style="width:${pct}%"></span></div>`
      : `<div class="soldout">Unfortunately our milk for today has been sold out. We hope to serve you tomorrow! 🐄</div>`;
  });
}

/* ---------- start-up on every page ---------- */
document.addEventListener("DOMContentLoaded", () => {
  buildSigninModal();
  renderUserButton();
  updateCartBadge();
  renderStockWidgets();

  const sb = $("#signinBtn");
  if (sb) sb.addEventListener("click", openSignin);

  // mobile menu
  const toggle = $(".nav-toggle");
  const nav = $(".main-nav");
  if (toggle) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });

  // footer year + farm details
  $$(".year").forEach(e => e.textContent = new Date().getFullYear());
  $$(".farm-phone").forEach(e => { e.textContent = FARM.phone; e.href = "tel:" + FARM.phone.replace(/\s/g, ""); });
  $$(".farm-address").forEach(e => e.textContent = LANG === "ta" ? FARM.addressTa : FARM.address);
  $$(".farm-hours").forEach(e => e.textContent = LANG === "ta" ? FARM.hoursTa : FARM.hours);
  $$(".farm-whatsapp").forEach(e => e.href = "https://wa.me/" + FARM.whatsapp);

  // logo animation: welcome intro on the home page, then the hero logo
  const askSignin = () => {
    if (!getUser() && !sessionStorage.getItem("vf_asked")) {
      sessionStorage.setItem("vf_asked", "1");
      setTimeout(openSignin, 600);
    }
  };
  runLogoAnimation(askSignin);
});

function runLogoAnimation(done) {
  const splash = $("#splash"), sv = $("#splashVideo"), hero = $("#heroVideo");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const playHero = () => { if (hero && !reduce) hero.play().catch(() => { }); };

  if (!splash || splash.hidden) { playHero(); done(); return; }

  let closed = false;
  const close = () => {
    if (closed) return; closed = true;
    try { sessionStorage.setItem("vf_intro", "1"); } catch (e) { }
    splash.classList.add("fade");
    setTimeout(() => { splash.hidden = true; }, 600);
    if (hero && hero.readyState >= 1) hero.currentTime = hero.duration;  // hero shows the finished logo
    else if (hero) hero.addEventListener("loadedmetadata", () => { hero.currentTime = hero.duration; }, { once: true });
    done();
  };
  sv.addEventListener("ended", () => setTimeout(close, 500));
  $("#skipSplash").addEventListener("click", close);
  splash.addEventListener("click", e => { if (e.target === splash) close(); });
  sv.play().catch(close);          // if the browser blocks autoplay, skip the intro
  setTimeout(close, 8000);         // safety net
}
