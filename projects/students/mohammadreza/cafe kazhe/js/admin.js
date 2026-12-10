
import {
  db,
  auth,
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "./firebase.js";

const loginBox = document.getElementById("loginBox");
const adminPanel = document.getElementById("adminPanel");
const loginError = document.getElementById("loginError");

let stopOrders = null;
let stopProducts = null;

// ورود مدیر
document.getElementById("loginButton").addEventListener(
  "click", async () => {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      loginError.textContent = "";

    } catch (error) {
      loginError.textContent = "ایمیل یا رمز عبور اشتباه است.";
    }
  }
);

// بررسی وضعیت ورود
onAuthStateChanged(auth, (user) => {

  if (stopOrders) stopOrders();
  if (stopProducts) stopProducts();

  if (user) {

    loginBox.style.display = "none";
    adminPanel.style.display = "block";

    listenToOrders();
    listenToProducts();

  } else {

    loginBox.style.display = "block";
    adminPanel.style.display = "none";
  }
});

// خروج مدیر
document.getElementById("logoutButton")
  .addEventListener("click", async () => {

    await signOut(auth);
  });

// افزودن محصول
document.getElementById("productForm")
  .addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("productName")
      .value.trim();

    const price = Number(document.getElementById("productPrice").value);

    const category = document.getElementById("productCategory").value;

    const image = document.getElementById("productImage")
      .value.trim();

    const description = document.getElementById("productDescription")
      .value.trim();

    if (!name || !Number.isSafeInteger(price) || price <= 0) {
      alert("نام و قیمت معتبر وارد کنید.");
      return;
    }

    if (name.length > 80 || description.length > 200 ||
        image.length > 1000) {
      alert("اطلاعات واردشده بیش از حد مجاز است.");
      return;
    }

    try {

      await addDoc(collection(db, "products"), {

        name,
        price,
        category,
        image,
        description,
        available: true,
        createdAt: serverTimestamp()

      });

      alert("محصول اضافه شد.");

      e.target.reset();

    } catch (error) {
      console.error(error);
      alert("افزودن محصول انجام نشد.");
    }
  });

// دریافت محصولات
function listenToProducts() {

  stopProducts = onSnapshot(
    collection(db, "products"),
    (snapshot) => {

      const container = document.getElementById("adminProducts");
      container.innerHTML = "";

      if (snapshot.empty) {
        container.textContent = "هنوز محصولی اضافه نشده است.";
        return;
      }

      snapshot.forEach((item) => {

        const product = item.data();

        const row = document.createElement("div");
        row.className = "product-admin";

        const info = document.createElement("span");
        info.textContent =
          `${product.name} - ${Number(product.price).toLocaleString("fa-IR")} تومان`;

        const availableButton = document.createElement("button");
        availableButton.textContent =
          product.available === false ? "فعال کردن" : "ناموجود کردن";

        availableButton.addEventListener("click", async () => {
          try {
            await updateDoc(doc(db, "products", item.id), {
              available: product.available === false
            });
          } catch (error) {
            alert("تغییر وضعیت محصول انجام نشد.");
          }
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "حذف";

        deleteButton.addEventListener("click", async () => {

          if (!confirm("این محصول حذف شود؟")) return;

          try {
            await deleteDoc(doc(db, "products", item.id));
          } catch (error) {
            alert("حذف محصول انجام نشد.");
          }
        });

        row.append(info, availableButton, deleteButton);
        container.appendChild(row);
      });

    },
    (error) => {
      console.error(error);
      document.getElementById("adminProducts").textContent =
        "دریافت محصولات با خطا مواجه شد.";
    }
  );
}

// دریافت لحظه ای سفارش ها
function listenToOrders() {

  const ordersQuery = query(
    collection(db, "orders"),
    orderBy("createdAt", "desc")
  );

  let firstLoad = true;
  let previousIds = new Set();

  stopOrders = onSnapshot(ordersQuery, (snapshot) => {

    const container = document.getElementById("ordersList");

    if (firstLoad) {
      previousIds = new Set(snapshot.docs.map(d => d.id));
      firstLoad = false;
    } else {

      snapshot.docChanges().forEach(change => {

        if (change.type === "added" &&
            !previousIds.has(change.doc.id)) {

          notifyNewOrder();
        }
      });

      previousIds = new Set(snapshot.docs.map(d => d.id));
    }

    container.innerHTML = "";

    if (snapshot.empty) {
      container.textContent = "هنوز سفارشی ثبت نشده است.";
      return;
    }

    snapshot.forEach((item) => {

      const order = item.data();

      const card = document.createElement("div");
      card.className = "order-card";

      if (order.status === "new") {
        card.classList.add("new-order");
      }

      const title = document.createElement("h3");
      title.textContent = "سفارش جدید";

      const customer = document.createElement("p");
      customer.textContent = "مشتری: " + order.customerName;

      const table = document.createElement("p");
      table.textContent = "میز: " + order.tableNumber;

      const itemsTitle = document.createElement("p");
      itemsTitle.textContent = "محصولات:";

      const itemsList = document.createElement("ul");

      (order.items || []).forEach(product => {
        const li = document.createElement("li");

        li.textContent =
          `${product.name} × ${product.quantity}`;

        itemsList.appendChild(li);
      });

      const total = document.createElement("h3");
      total.textContent =
        "مبلغ: " + Number(order.total).toLocaleString("fa-IR") +
        " تومان";

      const status = document.createElement("p");
      status.className = "status";

      const statuses = {
        new: "سفارش جدید",
        preparing: "در حال آماده سازی",
        completed: "تکمیل شده"
      };

      status.textContent =
        "وضعیت: " + (statuses[order.status] || "نامشخص");

      card.append(
        title,
        customer,
        table,
        itemsTitle,
        itemsList,
        total,
        status
      );

      if (order.status !== "completed") {

        const prepareButton = document.createElement("button");
        prepareButton.textContent = "شروع آماده سازی";

        prepareButton.addEventListener("click", () => {
          changeOrderStatus(item.id, "preparing");
        });

        const completeButton = document.createElement("button");
        completeButton.textContent = "تکمیل سفارش";

        completeButton.addEventListener("click", () => {
          changeOrderStatus(item.id, "completed");
        });

        card.append(prepareButton, completeButton);
      }

      container.appendChild(card);
    });

  }, (error) => {

    console.error(error);

    document.getElementById("ordersList").textContent =
      "دریافت سفارش‌ها با خطا مواجه شد.";
  });
}

// تغییر وضعیت سفارش
async function changeOrderStatus(id, status) {

  try {

    await updateDoc(doc(db, "orders", id), {
      status: status
    });

  } catch (error) {

    console.error(error);
    alert("تغییر وضعیت سفارش انجام نشد.");
  }
}

// اعلان سفارش جدید
function notifyNewOrder() {

  if ("Notification" in window &&
      Notification.permission === "granted") {

    new Notification("سفارش جدید KAZHE ☕", {
      body: "یک مشتری سفارش جدید ثبت کرده است."
    });
  }

  // صدای کوتاه اعلان
  try {

    const audio = new Audio(
      "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
    );

    audio.play().catch(() => {});

  } catch (error) {
    console.log("Audio notification unavailable");
  }
}

// درخواست اجازه اعلان بعد از ورود
if ("Notification" in window &&
    Notification.permission === "default") {

  Notification.requestPermission();
}
