/* =========================================================
   reviews.js — show reviews and let customers add one
   Reviews written on this site are saved in the visitor's browser.
   Real customer reviews should be added to REVIEWS in data.js.
   ========================================================= */

const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
const escapeHtml = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function allReviews() { return [...load("vf_reviews", []), ...REVIEWS]; }

function renderReviews() {
  const list = allReviews();
  const box = $("#reviewList");
  if (!list.length) {
    box.innerHTML = `<div class="empty-reviews"><p>🐄 ${t("No reviews yet.")}</p><p class="muted">${t("Tried our milk? Be the first to share your experience!")}</p></div>`;
    $("#avgRating").textContent = "–"; $("#avgStars").textContent = stars(0); $("#reviewCount").textContent = tf("reviews", { n: 0 });
    $("#ratingBars").innerHTML = "";
    return;
  }
  const avg = list.reduce((s, r) => s + r.rating, 0) / list.length;
  $("#avgRating").textContent = avg.toFixed(1);
  $("#avgStars").textContent = stars(Math.round(avg));
  $("#reviewCount").textContent = tf(list.length === 1 ? "review1" : "reviews", { n: list.length });
  $("#ratingBars").innerHTML = [5, 4, 3, 2, 1].map(n => {
    const c = list.filter(r => r.rating === n).length;
    return `<div class="rbar"><span>${n}★</span><div><i style="width:${(c / list.length) * 100}%"></i></div><span>${c}</span></div>`;
  }).join("");

  box.innerHTML = list.map(r => `
    <article class="review">
      <div class="review-head">
        <span class="avatar">${escapeHtml(r.name.charAt(0).toUpperCase())}</span>
        <div><strong>${escapeHtml(r.name)}</strong><br><small class="muted">${new Date(r.date).toLocaleDateString(LOCALE, { day: "numeric", month: "short", year: "numeric" })}</small></div>
        <span class="stars">${stars(r.rating)}</span>
      </div>
      <p>${escapeHtml(r.text)}</p>
    </article>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderReviews();
  const form = $("#reviewForm");
  const u = getUser(); if (u) form.rname.value = u.name;

  // clickable star picker
  let rating = 0;
  const picker = $("#starPicker");
  const paint = n => $$("button", picker).forEach((b, i) => b.classList.toggle("on", i < n));
  picker.addEventListener("click", e => { if (e.target.dataset.v) { rating = +e.target.dataset.v; paint(rating); } });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const err = $(".form-error", form);
    const name = form.rname.value.trim(), text = form.rtext.value.trim();
    if (!rating) return showErr(err, t("Please choose a star rating."));
    if (!name) return showErr(err, t("Please enter your name."));
    if (text.length < 10) return showErr(err, t("Please write a few words (at least 10 characters)."));
    err.hidden = true;
    const mine = load("vf_reviews", []);
    mine.unshift({ name, rating, text, date: new Date().toISOString() });
    save("vf_reviews", mine);
    form.rtext.value = ""; rating = 0; paint(0);
    renderReviews();
    showToast(t("Thank you for your review! 🙏"), "ok");
  });
});
