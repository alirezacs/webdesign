const API_URL = "http://localhost:3001/products";

let data = [];
let cart = [];

const icons = [
  "🧰", "📺", "✨", "🍳", "🛢️",
  "🔊", "🚗", "👖", "☕", "🎧"
];

function fa(number) {
  return Number(number).toLocaleString("fa-IR");
}

// دریافت محصولات از دیتابیس
async function loadProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("خطا در دریافت محصولات");
    }

    data = await response.json();

    render();
  } catch (error) {
    console.error(error);

    document.getElementById("products").textContent =
      "دریافت محصولات ناموفق بود. سرور را بررسی کنید.";
  }
}

// ساخت کارت محصول
function card(product) {
  return `
    <article class="card">
      <div class="photo">
        ${
          product.image
            ? `<img src="${product.image}" alt="${product.name}">`
            : `<span class="placeholder">
                ${icons[product.id % icons.length]}
              </span>`
        }
      </div>

      <div class="name">
        ${product.name}
      </div>

      <div class="rating">
        ⭐ ${product.rating}
        <span class="discount">
          ٪${fa(product.discount)}
        </span>
      </div>

      <div class="price">
        ${fa(product.price)} تومان
      </div>

      <div class="old">
        ${fa(product.oldPrice)} تومان
      </div>

      <button class="action"
        onclick="addCart(${product.id})">
        افزودن به سبد خرید
      </button>
    </article>
  `;
}

// نمایش محصولات
function render() {
  const products = document.getElementById("products");
  const best = document.getElementById("best");

  const featured = data.filter(p => p.featured);
  const bestsellers = data.filter(p => p.bestseller);

  products.innerHTML = featured.map(card).join("");
  best.innerHTML = bestsellers.map(card).join("");
}

// جستجوی محصولات
document.getElementById("search").addEventListener("input", function () {
  const query = this.value.trim().toLowerCase();

  const filtered = data.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );

  document.getElementById("products").innerHTML =
    filtered.map(card).join("");

  document.getElementById("best").innerHTML = "";
});

// سبد خرید
function addCart(id) {
  const product = data.find(p => p.id === id);

  if (!product) return;

  cart.push(product);

  document.getElementById("count").textContent =
    fa(cart.length);

  showToast("محصول به سبد خرید اضافه شد");
}

function showCart() {
  const box = document.getElementById("cart-items");

  if (cart.length === 0) {
    box.textContent = "سبد خرید شما خالی است.";
  } else {
    box.innerHTML = cart.map(product => `
      <p>
        ${product.name}
        - ${fa(product.price)} تومان
      </p>
    `).join("");
  }

  document.getElementById("modal").classList.add("show");
}

function closeModal() {
  document.getElementById("modal").classList.remove("show");
}

// پیام پایین صفحه
function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

// شروع برنامه
loadProducts();