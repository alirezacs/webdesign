let products = [
    {
        id: 1,
        name: "گوشی موبایل سامسونگ",
        category: "موبایل",
        price: 18000000,
        oldPrice: 22000000,
        image: "images/images.jpg"
    },
    {
        id: 2,
        name: "گوشی آیفون",
        category: "موبایل",
        price: 65000000,
        oldPrice: 70000000,
        image: "images/tzhpzdgQKYzjxM1tqnL8y0-gsL-AXMGdo38qrCwpEEQ8BBpu94eeG7ZMKT1RHq9nH2ocHsFVmT_piWNtXKjms6JYeqOrHG51upwmLgm9zotpsqelt1iv8-sl6o-5hjKPTzf48Wlqw9xVQx28cxc9GqaRHgupRFOTZBrWg19We5fZwD3C0G2yNr44WEgdfFtK.jpg"
    },
    {
        id: 3,
        name: "لپ تاپ ایسوس",
        category: "لپ تاپ",
        price: 42000000,
        oldPrice: 45000000,
        image: "images/images (2).jpg"
    },
    {
        id: 4,
        name: "هدفون بلوتوثی",
        category: "دیجیتال",
        price: 2500000,
        oldPrice: 3500000,
        image: "images/images (3).jpg"
    },
    {
        id: 5,
        name: "ساعت هوشمند",
        category: "دیجیتال",
        price: 3200000,
        oldPrice: 4000000,
        image: "images/images (4).jpg"
    },
    {
        id: 6,
        name: "کفش ورزشی",
        category: "ورزشی",
        price: 1800000,
        oldPrice: 2500000,
        image: "images/images (5).jpg"
    },
    {
        id: 7,
        name: "عینک آفتابی",
        category: "پوشاک",
        price: 900000,
        oldPrice: 1200000,
        image: "images/images (6).jpg"
    },
    {
        id: 8,
        name: "عطر و ادکلن",
        category: "زیبایی",
        price: 1500000,
        oldPrice: 2000000,
        image: "images/images (7).jpg"
    },
    {
        id: 9,
        name: "کیف دستی",
        category: "پوشاک",
        price: 1200000,
        oldPrice: 1600000,
        image: "images/images (8).jpg"
    },
    {
        id: 10,
        name: "دوربین عکاسی",
        category: "دیجیتال",
        price: 28000000,
        oldPrice: 32000000,
        image: "images/images (9).jpg"
    },
    {
        id: 11,
        name: "قهوه ساز",
        category: "خانه",
        price: 4500000,
        oldPrice: 5500000,
        image: "images/images (10).jpg"
    },
    {
        id: 12,
        name: "صندلی مدرن",
        category: "خانه",
        price: 3500000,
        oldPrice: 4000000,
        image: "images/images (11).jpg"
    },
    {
        id: 13,
        name: "عینک طبی",
        category: "زیبایی",
        price: 750000,
        oldPrice: 1000000,
        image: "images/download.jpg"
    },
    {
        id: 14,
        name: "توپ فوتبال",
        category: "ورزشی",
        price: 650000,
        oldPrice: 850000,
        image: "images/download (1).jpg"
    },
    {
        id: 15,
        name: "تبلت",
        category: "دیجیتال",
        price: 12500000,
        oldPrice: 14000000,
        image: "images/images (12).jpg"
    },
    {
        id: 16,
        name: "کفش روزمره",
        category: "پوشاک",
        price: 1400000,
        oldPrice: 1800000,
        image: "images/images (13).jpg"
    }
];

let cart = [];

let productList = document.getElementById("productList");
let amazingProducts = document.getElementById("amazingProducts");

let formatPrice = function(price) {
    return price.toLocaleString("fa-IR");
};

// نمایش محصولات

function showProducts(list, element) {

    element.innerHTML = "";

    if (list.length === 0) {
        element.innerHTML = "<p>محصولی پیدا نشد!</p>";
        return;
    }

    list.forEach(function(product) {

        let discount = Math.round(
            (product.oldPrice - product.price) /
            product.oldPrice * 100
        );

        element.innerHTML += `
            <div class="product">

                <span class="discount">${discount}٪</span>

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="old-price">
                    ${formatPrice(product.oldPrice)} تومان
                </p>

                <p class="price">
                    ${formatPrice(product.price)} تومان
                </p>

                <button onclick="addToCart(${product.id})">
                    افزودن به سبد خرید
                </button>

            </div>
        `;
    });
}

// نمایش همه محصولات
showProducts(products, productList);

// نمایش محصولات شگفت انگیز

showProducts(products.slice(0, 6), amazingProducts);


// افزودن به سبد خرید

function addToCart(id) {

    let product = products.find(function(item) {
        return item.id === id;
    });

    let item = cart.find(function(item) {
        return item.id === id;
    });

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert("محصول به سبد خرید اضافه شد");
}


// بروزرسانی سبد خرید

function updateCart() {

    let count = 0;
    let total = 0;
    let discount = 0;

    cart.forEach(function(item) {

        count += item.quantity;

        total += item.oldPrice * item.quantity;

        discount += (item.oldPrice - item.price) * item.quantity;

    });

    document.getElementById("cartCount").innerText =
        count.toLocaleString("fa-IR");

    document.getElementById("totalPrice").innerText =
        formatPrice(total);

    document.getElementById("discountPrice").innerText =
        formatPrice(discount);

    document.getElementById("finalPrice").innerText =
        formatPrice(total - discount);

    showCartItems();
}


// نمایش کالاهای سبد خرید

function showCartItems() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>سبد خرید شما خالی است.</p>";
        return;
    }

    cart.forEach(function(item) {

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>${formatPrice(item.price)} تومان</p>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                </div>

                <button class="remove"
                    onclick="removeItem(${item.id})">
                    حذف
                </button>

            </div>
        `;

    });

}


// تغییر تعداد محصول

function changeQuantity(id, amount) {

    let item = cart.find(function(item) {
        return item.id === id;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}


// حذف محصول

function removeItem(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    updateCart();
}


// باز کردن سبد خرید

document.getElementById("cartBtn").onclick = function() {

    document.getElementById("cartModal").style.display = "flex";

    updateCart();

};


// بستن سبد خرید

document.getElementById("closeCart").onclick = function() {

    document.getElementById("cartModal").style.display = "none";

};


// باز کردن ورود و ثبت نام

document.getElementById("loginBtn").onclick = function() {

    document.getElementById("loginModal").style.display = "flex";

};


// بستن پنجره ورود

document.getElementById("closeLogin").onclick = function() {

    document.getElementById("loginModal").style.display = "none";

};


// رفتن به فرم ثبت نام

document.getElementById("showRegister").onclick = function(e) {

    e.preventDefault();

    document.getElementById("loginForm").classList.add("hidden");

    document.getElementById("registerForm").classList.remove("hidden");

};


// برگشت به فرم ورود

document.getElementById("showLogin").onclick = function(e) {

    e.preventDefault();

    document.getElementById("registerForm").classList.add("hidden");

    document.getElementById("loginForm").classList.remove("hidden");

};


// ثبت نام نمایشی

document.getElementById("submitRegister").onclick = function() {

    let name = document.getElementById("registerName").value.trim();
    let phone = document.getElementById("registerPhone").value.trim();
    let password = document.getElementById("registerPassword").value;

    if (name === "" || phone === "" || password === "") {
        alert("لطفاً همه فیلدها را پر کنید");
        return;
    }

    if (password.length < 6) {
        alert("رمز عبور باید حداقل ۶ کاراکتر باشد");
        return;
    }

    alert("ثبت نام نمایشی با موفقیت انجام شد");

    document.getElementById("loginModal").style.display = "none";

};


// ورود نمایشی

document.getElementById("submitLogin").onclick = function() {

    let phone = document.getElementById("loginPhone").value.trim();
    let password = document.getElementById("loginPassword").value;

    if (phone === "" || password === "") {
        alert("لطفاً اطلاعات ورود را وارد کنید");
        return;
    }

    alert("ورود نمایشی با موفقیت انجام شد");

    document.getElementById("loginModal").style.display = "none";

};


// جستجوی محصولات

document.getElementById("search").addEventListener("input", function() {

    let value = this.value.trim().toLowerCase();

    let result = products.filter(function(product) {

        return product.name.toLowerCase().includes(value);

    });

    showProducts(result, productList);

});


// فیلتر دسته بندی

document.querySelectorAll(".filter").forEach(function(button) {

    button.onclick = function() {

        document.querySelectorAll(".filter").forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        let category = this.dataset.category;

        let result;

        if (category === "همه") {
            result = products;
        } else {
            result = products.filter(function(product) {
                return product.category === category;
            });
        }

        document.getElementById("search").value = "";

        showProducts(result, productList);

    };

});


// انتخاب دسته بندی از منوی بالا

document.querySelectorAll("nav a[data-category]").forEach(function(link) {

    link.onclick = function(e) {

        e.preventDefault();

        let category = this.dataset.category;

        let result = products.filter(function(product) {
            return product.category === category;
        });

        document.querySelectorAll(".filter").forEach(function(btn) {
            btn.classList.toggle(
                "active",
                btn.dataset.category === category
            );
        });

        document.getElementById("search").value = "";

        showProducts(result, productList);

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    };

});


// ثبت سفارش نمایشی

document.getElementById("checkoutBtn").onclick = function() {

    if (cart.length === 0) {
        alert("سبد خرید شما خالی است");
        return;
    }

    alert("سفارش شما به صورت نمایشی ثبت شد!");

    cart = [];

    updateCart();

    document.getElementById("cartModal").style.display = "none";

};


// بستن پنجره ها با کلیک روی فضای بیرون

window.onclick = function(e) {

    if (e.target.classList.contains("modal")) {
        e.target.style.display = "none";
    }

};
