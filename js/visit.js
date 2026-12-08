/* =========================================================
   visit.js — About page: farm map + book a farm visit
   ========================================================= */

/* photo gallery: tap a photo to see it big (arrows / swipe to move) */
function initLightbox() {
  const figs = $$("#gallery figure");
  if (!figs.length) return;
  const box = document.createElement("div");
  box.className = "lightbox"; box.hidden = true;
  box.innerHTML = `<button type="button" class="lb-close" aria-label="Close">&times;</button>
    <button type="button" class="lb-prev" aria-label="Previous photo">‹</button>
    <figure><img alt=""><figcaption></figcaption></figure>
    <button type="button" class="lb-next" aria-label="Next photo">›</button>`;
  document.body.appendChild(box);
  let i = 0;
  const show = n => {
    i = (n + figs.length) % figs.length;
    const img = $("img", figs[i]);
    $("img", box).src = img.src; $("img", box).alt = img.alt;
    $("figcaption", box).textContent = $("figcaption", figs[i]).textContent;
    box.hidden = false;
  };
  figs.forEach((f, n) => { f.tabIndex = 0; f.addEventListener("click", () => show(n)); f.addEventListener("keydown", e => { if (e.key === "Enter") show(n); }); });
  $(".lb-close", box).onclick = () => box.hidden = true;
  $(".lb-prev", box).onclick = e => { e.stopPropagation(); show(i - 1); };
  $(".lb-next", box).onclick = e => { e.stopPropagation(); show(i + 1); };
  box.addEventListener("click", e => { if (e.target === box) box.hidden = true; });
  document.addEventListener("keydown", e => {
    if (box.hidden) return;
    if (e.key === "Escape") box.hidden = true;
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  let x0 = null;
  box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
}

document.addEventListener("DOMContentLoaded", () => {
  initLightbox();
  // farm location map
  if (typeof L !== "undefined" && $("#farmMap")) {
    const m = L.map("farmMap", { scrollWheelZoom: false }).setView([FARM.lat, FARM.lng], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap contributors" }).addTo(m);
    L.marker([FARM.lat, FARM.lng], { icon: L.divIcon({ className: "emoji-marker", html: "🐄", iconSize: [34, 34], iconAnchor: [17, 17] }) })
      .addTo(m).bindPopup("<strong>Abi Farms</strong><br>" + t("Come visit us!")).openPopup();
  }
  const dir = $("#directionsLink");
  if (dir) dir.href = `${FARM.mapsLink}`;

  // visit booking
  const form = $("#visitForm");
  if (!form) return;
  const dateInput = form.vdate;
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  dateInput.min = tomorrow;
  const u = getUser();
  if (u) { form.vname.value = u.name; form.vphone.value = u.phone; }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const err = $(".form-error", form);
    const name = form.vname.value.trim(), phone = form.vphone.value.trim();
    if (!name) return showErr(err, t("Please enter your name."));
    if (!/^[6-9]\d{9}$/.test(phone)) return showErr(err, t("Please enter a valid 10-digit mobile number."));
    if (!form.vdate.value) return showErr(err, t("Please choose a date."));
    if (new Date(form.vdate.value).getDay() === 1) return showErr(err, t("Sorry, farm visits are closed on Mondays. Please choose another day."));
    err.hidden = true;

    const visit = { name, phone, date: form.vdate.value, slot: form.vslot.value, people: form.vpeople.value, created: Date.now() };
    const visits = load("vf_visits", []); visits.push(visit); save("vf_visits", visits);

    const nice = new Date(visit.date).toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long" });
    const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
    $("#visitDone").innerHTML = "✅ " + tf("visitDone", { name: esc(name), people: esc(t(visit.people)), date: nice, slot: esc(t(visit.slot)), phone: esc(phone) });
    $("#visitDone").hidden = false;
    form.reset();
  });
});
