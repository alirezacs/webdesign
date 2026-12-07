const loginPanel = document.getElementById("loginPanel");
const dashboard = document.getElementById("dashboard");
const ordersList = document.getElementById("ordersList");
const logoutBtn = document.getElementById("logoutBtn");
let orders = {};
let soundEnabled = false;
let firstLoad = true;

document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const msg = document.getElementById("loginMessage");
  msg.textContent = "در حال ورود...";
  try {
    await firebase.auth().signInWithEmailAndPassword(
      document.getElementById("adminEmail").value.trim(),
      document.getElementById("adminPassword").value
    );
  } catch (err) {
    msg.textContent = "ورود ناموفق بود. ایمیل، رمز عبور و فعال بودن ورود ایمیلی را بررسی کنید.";
  }
});

firebase.auth().onAuthStateChanged(user => {
  if (user) {
    loginPanel.classList.add("hidden"); dashboard.classList.remove("hidden"); logoutBtn.classList.remove("hidden");
    startOrders();
  } else {
    loginPanel.classList.remove("hidden"); dashboard.classList.add("hidden"); logoutBtn.classList.add("hidden");
    db.ref("orders").off();
  }
});
logoutBtn.addEventListener("click", () => firebase.auth().signOut());

function startOrders() {
  db.ref("orders").orderByChild("createdAt").on("value", snapshot => {
    orders = {};
    snapshot.forEach(child => { orders[child.key] = child.val(); });
    renderOrders();
    if (!firstLoad && soundEnabled) playBeep();
    firstLoad = false;
  }, err => { ordersList.textContent = "خطا در دریافت سفارش‌ها. قوانین دسترسی دیتابیس را بررسی کنید."; });
}
function renderOrders() {
  const list = Object.entries(orders).sort((a,b)=>(b[1].createdAt||0)-(a[1].createdAt||0));
  const pending = list.filter(([,o])=>o.status!=="done").length;
  document.getElementById("totalOrders").textContent = new Intl.NumberFormat("fa-IR").format(list.length);
  document.getElementById("pendingOrders").textContent = new Intl.NumberFormat("fa-IR").format(pending);
  document.getElementById("doneOrders").textContent = new Intl.NumberFormat("fa-IR").format(list.length-pending);
  if (!list.length) { ordersList.innerHTML='<p class="empty">هنوز سفارشی ثبت نشده است.</p>'; return; }
  ordersList.innerHTML = list.map(([id,o]) => {
    const date = o.createdAt ? new Date(o.createdAt).toLocaleString("fa-IR") : "لحظاتی پیش";
    const items = (o.items||[]).map(i=>`<div class="admin-item"><span>${escapeHtml(i.name)} × ${i.quantity}</span><b>${formatMoney(i.subtotal)}</b></div>`).join("");
    return `<article class="order-card">
      <div class="order-card-head"><div><span class="order-number">سفارش ${escapeHtml(id.slice(-6))}</span><h3>${escapeHtml(o.customer||"مشتری")}</h3></div>
      <span class="status ${o.status==="done"?"status-done":"status-new"}">${o.status==="done"?"تکمیل‌شده":"در انتظار آماده‌سازی"}</span></div>
      <div class="order-meta"><span>میز: ${escapeHtml(o.table||"ثبت نشده")}</span><span>${date}</span></div>
      <div class="admin-items">${items}</div>
      ${o.note?`<p class="order-note">توضیحات: ${escapeHtml(o.note)}</p>`:""}
      <div class="order-card-foot"><strong>${formatMoney(o.total||0)}</strong>
      ${o.status==="done"?"":`<button class="gold-button small-btn" data-done="${id}">تکمیل سفارش</button>`}</div>
    </article>`;
  }).join("");
  ordersList.querySelectorAll("[data-done]").forEach(btn=>btn.addEventListener("click", async()=>{
    btn.disabled=true;
    try { await db.ref("orders/"+btn.dataset.done+"/status").set("done"); }
    catch(e) { alert("تغییر وضعیت انجام نشد."); btn.disabled=false; }
  }));
}
function formatMoney(n) { return new Intl.NumberFormat("fa-IR").format(n)+" تومان"; }
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
document.getElementById("soundBtn").addEventListener("click", e => {
  soundEnabled = true; e.target.textContent = "صدای اعلان فعال است ✓"; e.target.disabled = true;
});
function playBeep() {
  try {
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    const osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination); osc.frequency.value=880;
    gain.gain.setValueAtTime(0.12,ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.35);
    osc.start(); osc.stop(ctx.currentTime+0.35);
  } catch(e) {}
}
