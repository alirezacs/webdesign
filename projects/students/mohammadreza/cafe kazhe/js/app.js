
import {
  db,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp
} from "./firebase.js";

// اطلاعات محصولات
let products = [];
let cart = [];
let selectedCategory = "all";

// دریافت محصولات از Firebase
const productsContainer = document.getElementById("products");

onSnapshot(collection(db, "products"), (snapshot) => {

  products = snapshot.docs.map(item => ({
    id: item.id,
    ...item.data()
  }));

  renderProducts();

}, (error) => {
  console.error(error);
  productsContainer.textContent = "دریافت منو ناموفق بود.";
});

// نمایش محصولات
function renderProducts() {

  productsContainer.innerHTML = "";

  const filtered = products.filter(product => {
    return product.available !== false &&
      (selectedCategory === "all" ||
       product.category === selectedCategory);
  });

  if (filtered.length === 0) {
    productsContainer.textContent = "محصولی در این دسته وجود ندارد.";
    return;
  }

  filtered.forEach((product, index) => {

    const card = document.createElement("article");
    card.className = "product-card";
    card.style.animationDelay = `${index * 0.08}s`;

    const img = document.createElement("img");
    img.src = product.image || "https://placehold.co/600x400?text=KAZHE";
    img.alt = product.name || "محصول کافه";
    img.loading = "lazy";
    img.onerror = () => {
      img.src = "https://placehold.co/600x400?text=KAZHE";
    };

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description || "";

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent =
      Number(product.price).toLocaleString("fa-IR") + " تومان";

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.textContent = "افزودن +";
    addButton.addEventListener("click", () => addToCart(product.id));

    bottom.append(price, addButton);
    info.append(name, description, bottom);
    card.append(img, info);

    productsContainer.appendChild(card);
  });
}

// فیلتر دسته بندی
window.filterProducts = function(category, button) {

  selectedCategory = category;

  document.querySelectorAll(".category").forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");

  renderProducts();
};

// افزودن به سبد خرید
function addToCart(id) {

  const product = products.find(item => item.id === id);

  if (!product || product.available === false) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      quantity: 1
    });
  }

  renderCart();

  document.getElementById("cartCount").textContent =
    cart.reduce((sum, item) => sum + item.quantity, 0);
}

// نمایش سبد خرید
function renderCart() {

  const container = document.getElementById("cartItems");
  const totalElement = document.getElementById("cartTotal");

  container.innerHTML = "";

  if (cart.length === 0) {
    container.textContent = "سبد خرید خالی است";
  }

  cart.forEach(item => {

    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("span");
    details.textContent =
      `${item.name} × ${item.quantity}`;

    const price = document.createElement("strong");
    price.textContent =
      (item.price * item.quantity).toLocaleString("fa-IR") + " تومان";

    const remove = document.createElement("button");
    remove.textContent = "حذف";
    remove.addEventListener("click", () => {
      removeFromCart(item.id);
    });

    row.append(details, price, remove);
    container.appendChild(row);
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  totalElement.textContent =
    total.toLocaleString("fa-IR") + " تومان";
}

// حذف محصول از سبد
function removeFromCart(id) {

  cart = cart.filter(item => item.id !== id);

  renderCart();

  document.getElementById("cartCount").textContent =
    cart.reduce((sum, item) => sum + item.quantity, 0);
}

// باز و بسته کردن سبد
window.toggleCart = function() {

  document.getElementById("cartPanel")
    .classList.toggle("open");

  document.getElementById("cartOverlay")
    .classList.toggle("open");
};

// ثبت سفارش
window.submitOrder = async function() {

  if (cart.length === 0) {
    alert("سبد خرید شما خالی است!");
    return;
  }

  const name = document.getElementById("customerName")
    .value.trim();

  const table = document.getElementById("tableNumber")
    .value.trim();

  if (!name) {
    alert("لطفاً نام خود را وارد کنید.");
    return;
  }

  if (name.length > 60 || table.length > 20) {
    alert("اطلاعات واردشده بیش از حد مجاز است.");
    return;
  }

  const button = document.querySelector(".submit-order");
  button.disabled = true;
  button.textContent = "در حال ثبت سفارش...";

  try {

    // قیمت و اطلاعات محصول از اطلاعات فعلی دیتابیس بررسی می‌شوند
    const orderItems = cart.map(item => {
      const current = products.find(p => p.id === item.id);

      if (!current || current.available === false ||
          Number(current.price) !== item.price) {
        throw new Error("یکی از محصولات تغییر کرده است. منو را بررسی کنید.");
      }

      return {
        productId: item.id,
        name: current.name,
        price: Number(current.price),
        quantity: item.quantity
      };
    });

    const total = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );

    await addDoc(collection(db, "orders"), {

      customerName: name,
      tableNumber: table || "بدون شماره میز",

      items: orderItems,
      total: total,

      status: "new",

      createdAt: serverTimestamp()

    });

    alert("سفارش شما با موفقیت ثبت شد ☕");

    cart = [];
    renderCart();

    document.getElementById("customerName").value = "";
    document.getElementById("tableNumber").value = "";
    document.getElementById("cartCount").textContent = "0";

    toggleCart();

  } catch (error) {

    console.error(error);
    alert(error.message || "ثبت سفارش ناموفق بود. دوباره تلاش کنید.");

  } finally {
    button.disabled = false;
    button.textContent = "ثبت سفارش";
  }
};
