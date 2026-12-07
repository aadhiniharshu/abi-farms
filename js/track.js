/* =========================================================
   track.js — order status, ETA and live delivery map
   NOTE: this is a demo. Ramesh's position is simulated along the
   route. For real live tracking, Ramesh's phone would send its GPS
   location to a database (e.g. Firebase) and this page would read it.
   ========================================================= */

let speed = 1;          // 1 = real time, 30 = demo fast-forward
let simStart, simElapsed = 0;

function findOrder() {
  const orders = load("vf_orders", []);
  const id = new URLSearchParams(location.search).get("id");
  return { order: id ? orders.find(o => o.id === id) : orders[0], orders };
}

function renderOrderList(orders) {
  const list = $("#orderList");
  if (!orders.length) { list.innerHTML = `<p class="muted">${t("No orders yet.")}</p>`; return; }
  list.innerHTML = orders.slice(0, 6).map(o => `
    <a class="order-row" href="track.html?id=${o.id}">
      <span><strong>#${o.id}</strong> · ${new Date(o.createdAt).toLocaleDateString(LOCALE, { day: "numeric", month: "short" })}</span>
      <span>${o.mode === "delivery" ? "🛵 " + t("Delivery") : "🏡 " + t("Pickup")}</span>
      <strong>${rupees(o.total)}</strong>
    </a>`).join("");
}

function renderOrder(o) {
  $("#orderId").textContent = "#" + o.id;
  $("#orderItems").innerHTML = o.items.map(i => {
    const p = getProduct(i.pid); if (!p) return "";
    const v = getVariant(p, i.vid);
    return `<li><span>${pName(p)} <small class="muted">(${t(v.label)}) × ${qtyText(v, i.qty)}</small></span><span>${rupees(linePrice(v, i.qty))}</span></li>`;
  }).join("") + `<li class="total"><span>${t("Total")}</span><span>${rupees(o.total)}</span></li>`;
  $("#orderPay").textContent = o.payment === "upi" ? t("Paid by UPI") + (o.upiRef ? " (Ref: " + o.upiRef + ")" : "") : t(o.mode === "delivery" ? "Cash on delivery" : "Pay at the farm");
  $("#orderSlot").textContent = t(o.slot);
  $("#orderAddr").textContent = o.mode === "delivery" ? o.address : (LANG === "ta" ? FARM.addressTa : FARM.address) + " (" + t("Pickup") + ")";

  const eta = new Date(o.createdAt + o.etaMinutes * 60000);
  $("#etaTime").textContent = eta.toLocaleTimeString(LOCALE, { hour: "numeric", minute: "2-digit" });

  if (o.mode === "pickup") {
    $("#deliveryPartner").hidden = true;
    $("#demoBtn").hidden = true;
    $("#etaLabel").textContent = t("Ready for pickup by");
    $("#stepOut").textContent = t("Ready at farm");
    $("#stepDone").textContent = t("Picked up");
  }
  $("#partnerName").textContent = FARM.deliveryPartner.name;
  $("#partnerCall").href = "tel:" + FARM.deliveryPartner.phone.replace(/\s/g, "");

  initTrackMap(o);
  simStart = Date.now();
  simElapsed = (Date.now() - o.createdAt);
  tick(o);
}

let tMap, rider, routePts = [];
function initTrackMap(o) {
  if (typeof L === "undefined") return;
  const farm = [FARM.lat, FARM.lng];
  const home = o.lat ? [o.lat, o.lng] : [FARM.lat + 0.02, FARM.lng + 0.02];
  tMap = L.map("trackMap", { scrollWheelZoom: false });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(tMap);
  const icon = e => L.divIcon({ className: "emoji-marker", html: e, iconSize: [34, 34], iconAnchor: [17, 17] });
  L.marker(farm, { icon: icon("🐄") }).addTo(tMap).bindPopup("Abi Farms");

  if (o.mode === "pickup") { tMap.setView(farm, 14); return; }

  L.marker(home, { icon: icon("🏠") }).addTo(tMap).bindPopup("Your location");
  // a gently curved route between farm and home
  const mid = [(farm[0] + home[0]) / 2 + (home[1] - farm[1]) * 0.15, (farm[1] + home[1]) / 2 - (home[0] - farm[0]) * 0.15];
  for (let t = 0; t <= 1.0001; t += 0.02) {
    routePts.push([
      (1 - t) ** 2 * farm[0] + 2 * (1 - t) * t * mid[0] + t * t * home[0],
      (1 - t) ** 2 * farm[1] + 2 * (1 - t) * t * mid[1] + t * t * home[1]
    ]);
  }
  L.polyline(routePts, { color: "#3f8f3a", weight: 5, opacity: .7, dashArray: "8 8" }).addTo(tMap);
  rider = L.marker(farm, { icon: icon("🛵") }).addTo(tMap).bindPopup(FARM.deliveryPartner.name + " — " + t("Out for delivery"));
  tMap.fitBounds(L.latLngBounds([farm, home]).pad(0.3));
}

function tick(o) {
  const totalMs = o.etaMinutes * 60000;
  const elapsed = simElapsed + (Date.now() - simStart) * speed;
  const f = Math.min(1, elapsed / totalMs);

  // status steps: placed → packed → out for delivery → delivered
  const stage = f >= 1 ? 3 : f > 0.25 ? 2 : f > 0.08 ? 1 : 0;
  $$(".step").forEach((s, i) => { s.classList.toggle("done", i <= stage); s.classList.toggle("current", i === stage); });

  const minsLeft = Math.max(0, Math.ceil((totalMs - elapsed) / 60000));
  $("#etaMins").textContent = f >= 1 ? t(o.mode === "delivery" ? "Delivered ✔" : "Ready ✔") : tf("mins", { n: minsLeft });

  if (rider && routePts.length) {
    // rider waits at farm while packing, then moves along the route
    const move = Math.max(0, Math.min(1, (f - 0.25) / 0.75));
    const idx = Math.min(routePts.length - 1, Math.floor(move * (routePts.length - 1)));
    rider.setLatLng(routePts[idx]);
    $("#partnerStatus").textContent = stage < 2 ? t("is packing your order at the farm")
      : stage === 2 ? tf("onWay", { n: minsLeft }) : t("has delivered your order");
  }
  if (f < 1) setTimeout(() => tick(o), 1000);
}

document.addEventListener("DOMContentLoaded", () => {
  const { order, orders } = findOrder();
  renderOrderList(orders);
  if (!order) { $("#trackArea").hidden = true; $("#noOrder").hidden = false; return; }
  renderOrder(order);
  $("#demoBtn").addEventListener("click", e => {
    simElapsed += (Date.now() - simStart) * speed; simStart = Date.now();
    speed = speed === 1 ? 30 : 1;
    e.target.textContent = t(speed === 1 ? "▶ Demo: fast-forward delivery" : "⏸ Back to real time");
  });
});
