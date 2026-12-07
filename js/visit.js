/* =========================================================
   visit.js — About page: farm map + book a farm visit
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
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
