const menu = [
  {id:"espresso", name:"اسپرسو", category:"قهوه گرم", price:85000, desc:"قهوه غلیظ با عطر و طعم ماندگار", image:"https://images.unsplash.com/photo-1510707577719-ae7c14805e76?w=700"},
  {id:"americano", name:"آمریکانو", category:"قهوه گرم", price:105000, desc:"اسپرسو و آب داغ؛ ساده و دلنشین", image:"https://images.unsplash.com/photo-1551030173-122aabd8f4c5?w=700"},
  {id:"latte", name:"کافه لاته", category:"قهوه گرم", price:135000, desc:"ترکیب اسپرسو و شیر بخار داده‌شده", image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"},
  {id:"cappuccino", name:"کاپوچینو", category:"قهوه گرم", price:130000, desc:"اسپرسو، شیر و فوم لطیف", image:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=700"},
  {id:"iced-latte", name:"آیس لاته", category:"نوشیدنی سرد", price:145000, desc:"لاته خنک با یخ", image:"https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=700"},
  {id:"mojito", name:"موهیتو", category:"نوشیدنی سرد", price:125000, desc:"نوشیدنی خنک با نعنا و لیمو", image:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=700"},
  {id:"cheesecake", name:"چیزکیک", category:"کیک و دسر", price:155000, desc:"دسر لطیف با بافت خامه‌ای", image:"https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700"},
  {id:"brownie", name:"براونی شکلاتی", category:"کیک و دسر", price:120000, desc:"کیک شکلاتی با طعم غنی", image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700"}
];

const money = n => new Intl.NumberFormat("fa-IR").format(n) + " تومان";
const digits = n => new Intl.NumberFormat("fa-IR").format(n);
let cart = {};
let activeCategory = "همه";

const categoriesEl = document.getElementById("categories");
const productsEl = document.getElementById("products");
const cartItemsEl = document.getElementById("cartItems");

function renderCategories() {
  const categories = ["همه", ...new Set(menu.map(p => p.category))];
  categoriesEl.innerHTML = categories.map(c => `<button class="category-btn ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
  categoriesEl.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category; renderCategories(); renderProducts();
  }));
}
function renderProducts() {
  const list = activeCategory === "همه" ? menu : menu.filter(p => p.category === activeCategory);
  productsEl.innerHTML = list.map(p => `
    <article class="product-card">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
      <p>${p.desc}</p><div class="product-bottom"><strong>${money(p.price)}</strong>
      <button class="add-btn" data-id="${p.id}" aria-label="افزودن ${p.name}">+</button></div></div>
    </article>`).join("");
  productsEl.querySelectorAll(".add-btn").forEach(btn => btn.addEventListener("click", () => {
    cart[btn.dataset.id] = (cart[btn.dataset.id] || 0) + 1; renderCart();
  }));
}
function renderCart() {
  const entries = Object.entries(cart).filter(([,q]) => q > 0);
  const count = entries.reduce((s,[,q]) => s+q,0);
  const total = entries.reduce((s,[id,q]) => s + menu.find(p=>p.id===id).price*q,0);
  document.getElementById("cartCount").textContent = digits(count);
  document.getElementById("cartTotal").textContent = money(total);
  if (!entries.length) { cartItemsEl.innerHTML = '<p class="empty">هنوز محصولی انتخاب نکرده‌اید.</p>'; return; }
  cartItemsEl.innerHTML = entries.map(([id,q]) => {
    const p = menu.find(x=>x.id===id);
    return `<div class="cart-row"><div><b>${p.name}</b><small>${money(p.price)}</small></div>
      <div class="quantity"><button data-action="minus" data-id="${id}">−</button><span>${digits(q)}</span><button data-action="plus" data-id="${id}">+</button></div></div>`;
  }).join("");
  cartItemsEl.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
    const id=btn.dataset.id; cart[id] = (cart[id]||0) + (btn.dataset.action==="plus"?1:-1);
    if (cart[id] <= 0) delete cart[id]; renderCart();
  }));
}

document.getElementById("orderForm").addEventListener("submit", async e => {
  e.preventDefault();
  const message = document.getElementById("formMessage");
  const button = document.getElementById("submitOrder");
  const entries = Object.entries(cart).filter(([,q])=>q>0);
  if (!entries.length) { message.textContent = "ابتدا یک محصول به سبد خرید اضافه کن."; return; }
  const customer = document.getElementById("customerName").value.trim();
  if (!customer) { message.textContent = "لطفاً نام خود را وارد کن."; return; }
  const items = entries.map(([id,quantity]) => {
    const p=menu.find(x=>x.id===id);
    return {id:p.id, name:p.name, quantity, unitPrice:p.price, subtotal:p.price*quantity};
  });
  const total = items.reduce((s,p)=>s+p.subtotal,0);
  const order = {
    customer,
    table: document.getElementById("tableNumber").value.trim(),
    note: document.getElementById("orderNote").value.trim(),
    items, total, status:"new",
    createdAt: firebase.database.ServerValue.TIMESTAMP
  };
  button.disabled = true; button.textContent = "در حال ثبت...";
  try {
    await db.ref("orders").push(order);
    cart = {}; renderCart(); e.target.reset();
    message.textContent = "سفارش شما با موفقیت ثبت شد. ممنون از انتخاب کافه کلاژه!";
    message.classList.add("success");
  } catch (err) {
    console.error(err);
    message.textContent = "ثبت سفارش انجام نشد. اتصال اینترنت و تنظیمات سایت را بررسی کنید.";
  } finally { button.disabled = false; button.textContent = "ثبت سفارش"; }
});

renderCategories(); renderProducts(); renderCart();
