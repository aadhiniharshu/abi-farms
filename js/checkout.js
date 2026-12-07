/* =========================================================
   checkout.js — cart page: items, delivery/pickup, map pin,
   payment (UPI / cash), and placing the order
   ========================================================= */

let map, pin, pinLatLng = null;

function renderCart() {
  const cart = getCart();
  const box = $("#cartItems");
  const empty = cart.length === 0;
  $("#emptyCart").hidden = !empty;
  $("#checkoutArea").hidden = empty;
  if (empty) return;

  box.innerHTML = cart.map((item, i) => {
    const p = getProduct(item.pid), v = getVariant(p, item.vid);
    return `
    <div class="cart-item">
      <img src="${p.photo || "images/icons/" + p.icon + ".svg"}" alt="">
      <div class="ci-info">
        <strong>${pName(p)}</strong>
        <span class="muted">${t(v.label)}</span>
        <div class="qty small">
          <button type="button" data-act="minus" data-i="${i}" aria-label="Less">−</button>
          <span>${qtyText(v, item.qty)}</span>
          <button type="button" data-act="plus" data-i="${i}" aria-label="More">+</button>
        </div>
      </div>
      <div class="ci-right">
        <strong>${rupees(linePrice(v, item.qty))}</strong>
        <button type="button" class="btn-link remove" data-act="remove" data-i="${i}">${t("Remove")}</button>
      </div>
    </div>`;
  }).join("");
  renderSummary();
}

function deliveryMode() { return $("input[name=mode]:checked").value; }

function renderSummary() {
  const sub = cartTotal();
  const fee = deliveryMode() === "delivery" && sub < FARM.freeDeliveryAbove ? FARM.deliveryFee : 0;
  $("#sumSubtotal").textContent = rupees(sub);
  $("#sumDelivery").textContent = deliveryMode() === "pickup" ? t("Pickup — free") : (fee ? rupees(fee) : t("FREE"));
  $("#sumTotal").textContent = rupees(sub + fee);
  $("#freeHint").textContent = deliveryMode() === "delivery" && sub < FARM.freeDeliveryAbove
    ? tf("freeMore", { amt: rupees(FARM.freeDeliveryAbove - sub) }) : "";
  $("#upiAmount").textContent = rupees(sub + fee);
  return sub + fee;
}

/* cart + / − / remove buttons */
function onCartClick(e) {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const cart = getCart(), i = +btn.dataset.i, item = cart[i];
  const p = getProduct(item.pid), v = getVariant(p, item.vid);
  if (btn.dataset.act === "remove") cart.splice(i, 1);
  if (btn.dataset.act === "minus") { item.qty -= v.step; if (item.qty < v.min) cart.splice(i, 1); }
  if (btn.dataset.act === "plus") {
    if (p.isMilk && cartMilkLitres(cart) + v.step > milkLeft()) return showToast(t("No more milk left for today."), "warn");
    if (p.id === "seempal" && cartSeempal(cart) + 1 > seempalLeft()) return showToast(t("No more Seempal left today."), "warn");
    item.qty += v.step;
  }
  saveCart(cart);
  renderCart();
}

/* ---------- map for choosing delivery location ---------- */
function initMap() {
  if (map || typeof L === "undefined") return;
  const saved = load("vf_pin", null);
  const start = saved || [FARM.lat, FARM.lng];
  map = L.map("pickMap").setView(start, 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
  L.marker([FARM.lat, FARM.lng], { icon: emojiIcon("🐄") }).addTo(map).bindPopup("Abi Farms");
  if (saved) setPin(saved);
  map.on("click", e => setPin([e.latlng.lat, e.latlng.lng]));
}
function emojiIcon(emoji) {
  return L.divIcon({ className: "emoji-marker", html: emoji, iconSize: [34, 34], iconAnchor: [17, 17] });
}
function setPin(latlng) {
  pinLatLng = latlng;
  if (!pin) {
    pin = L.marker(latlng, { draggable: true, icon: emojiIcon("🏠") }).addTo(map);
    pin.on("dragend", () => { const p = pin.getLatLng(); pinLatLng = [p.lat, p.lng]; showPinText(); });
  } else pin.setLatLng(latlng);
  showPinText();
}
function showPinText() {
  $("#pinText").textContent = "📍 " + tf("pinned", { ll: pinLatLng[0].toFixed(4) + ", " + pinLatLng[1].toFixed(4) });
}
function useMyLocation() {
  if (!navigator.geolocation) return showToast(t("Location is not supported on this device."), "warn");
  showToast(t("Finding your location…"));
  navigator.geolocation.getCurrentPosition(
    pos => { const ll = [pos.coords.latitude, pos.coords.longitude]; map.setView(ll, 16); setPin(ll); },
    () => showToast(t("Couldn't get your location. Please tap on the map instead."), "warn"),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

/* ---------- switch between delivery / pickup and UPI / cash ---------- */
function onModeChange() {
  const delivery = deliveryMode() === "delivery";
  $("#deliveryFields").hidden = !delivery;
  $("#pickupFields").hidden = delivery;
  $("#codLabel").textContent = t(delivery ? "Cash on delivery" : "Pay at the farm (cash)");
  $$(".choice").forEach(c => c.classList.toggle("selected", $("input", c).checked));
  if (delivery) { initMap(); setTimeout(() => map && map.invalidateSize(), 100); }
  renderSummary();
}
function onPayChange() {
  const upi = $("input[name=pay]:checked").value === "upi";
  $("#upiBox").hidden = !upi;
  $$(".choice").forEach(c => c.classList.toggle("selected", $("input", c).checked));
}

function fillFromUser() {
  const u = getUser(), f = $("#checkoutForm");
  if (!u) return;
  if (!f.cname.value) f.cname.value = u.name;
  if (!f.cphone.value) f.cphone.value = u.phone;
  if (!f.caddress.value) f.caddress.value = u.address;
}

/* ---------- place order ---------- */
function placeOrder(e) {
  e.preventDefault();
  const f = $("#checkoutForm"), err = $("#checkoutError");
  const cart = getCart();
  if (!cart.length) return;
  const delivery = deliveryMode() === "delivery";
  const name = f.cname.value.trim(), phone = f.cphone.value.trim(), address = f.caddress.value.trim();

  if (!name) return showErr(err, t("Please enter your name."));
  if (!/^[6-9]\d{9}$/.test(phone)) return showErr(err, t("Please enter a valid 10-digit mobile number."));
  if (delivery && address.length < 8) return showErr(err, t("Please enter your delivery address."));
  if (delivery && !pinLatLng) return showErr(err, t("Please pin your location on the map (tap the map or use 'Use my current location')."));

  // final stock check (someone else may have bought it)
  if (cartMilkLitres(cart) > milkLeft()) return showErr(err, tf("stockChanged", { n: milkLeft() }));
  if (cartSeempal(cart) > seempalLeft()) return showErr(err, tf("seempalOnly", { n: seempalLeft() }));
  err.hidden = true;

  // save sign-in details if not signed in yet
  if (!getUser()) setUser({ name, phone, address });
  if (pinLatLng) save("vf_pin", pinLatLng);

  const total = renderSummary();
  const order = {
    id: "VF" + Date.now().toString().slice(-6),
    createdAt: Date.now(),
    items: cart,
    total,
    mode: delivery ? "delivery" : "pickup",
    slot: delivery ? f.slot.value : f.pickupSlot.value,
    name, phone, address,
    lat: pinLatLng ? pinLatLng[0] : null,
    lng: pinLatLng ? pinLatLng[1] : null,
    payment: $("input[name=pay]:checked").value,
    upiRef: f.upiRef ? f.upiRef.value.trim() : ""
  };
  // estimated time: 10 min to pack + ~4 min per km by two-wheeler
  const km = order.lat ? distanceKm(FARM.lat, FARM.lng, order.lat, order.lng) : 0;
  order.etaMinutes = delivery ? Math.round(10 + Math.max(5, km * 4)) : 20;

  const orders = load("vf_orders", []);
  orders.unshift(order);
  save("vf_orders", orders);
  useStock(cartMilkLitres(cart), cartSeempal(cart));
  saveCart([]);
  location.href = "track.html?id=" + order.id;
}

function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371, toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  $("#cartItems").addEventListener("click", onCartClick);
  $$("input[name=mode]").forEach(r => r.addEventListener("change", onModeChange));
  $$("input[name=pay]").forEach(r => r.addEventListener("change", onPayChange));
  $("#useLocation").addEventListener("click", useMyLocation);
  $("#checkoutForm").addEventListener("submit", placeOrder);
  $("#placeOrderBtn").addEventListener("click", () => $("#checkoutForm").requestSubmit());

  // UPI deep link — opens GPay / PhonePe / Paytm on phones
  $("#upiPayBtn").addEventListener("click", () => {
    const amt = renderSummary();
    location.href = `upi://pay?pa=${FARM.upiId}&pn=${encodeURIComponent(FARM.name)}&am=${amt}&cu=INR&tn=${encodeURIComponent("Abi Farms order")}`;
  });
  $("#upiId").textContent = FARM.upiId || t("Coming soon — please choose cash for now");
  if (!FARM.upiId) $("#upiPayBtn").hidden = true;
  $("#farmAddr").textContent = LANG === "ta" ? FARM.addressTa : FARM.address;
  $("#farmDirections").href = `${FARM.mapsLink}`;

  fillFromUser();
  document.addEventListener("vf:user", fillFromUser);
  if (!$("#checkoutArea").hidden) onModeChange();
  onPayChange();
});
