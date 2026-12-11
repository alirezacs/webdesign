

const products = [
    {
        name: "گوشی موبایل سامسونگ",
        price: "۴۵۸,۸۰۰,۰۰۰",
        image: "images/samsung.webp",
        discount: "۱۵٪"
    },
    {
        name: "هدفون بلوتوثی",
        price: "۱۲,۴۵۰,۰۰۰",
        image: "images/headphone.webp",
        discount: "۲۰٪"
    },
    {
        name: "ساعت هوشمند",
        price: "۴۳,۲۰۰,۰۰۰",
        image: "images/newwatch.jfif",
        discount: "۱۰٪"
    },
    {
        name: "لپ‌تاپ مدل جدید",
        price: "۲۴۵,۰۰۰,۰۰۰",
        image: "images/newlaptop.jfif",
        discount: "۱۲٪"
    },
    {
        name: "اسپیکر بلوتوثی",
        price: "۵۱,۸۰۰,۰۰۰",
        image: "images/speacker.webp",
        discount: "۱۸٪"
    },
    {
        name: "ماوس بی سیم",
        price: "۸,۸۰۰,۰۰۰",
        image: "images/mouse.jfif",
        discount: "۱۸٪"
    },
    {
        name: "ماشین اصلاح",
        price: "۵,۱۰۰,۰۰۰",
        image: "images/shave.jfif",
        discount: "۸٪"
    },
    {
        name: "قاب گوشی",
        price: "۱,۸۰۰,۰۰۰",
        image: "images/cover.jfif",
        discount: "۱٪"
    },
    {
        name: "تلویزیون",
        price: "۱۰۵,۰۰۰,۰۰۰",
        image: "images/tv.jfif",
        discount: "۱٪"
    },
    {
        name: "ادکلن",
        price: "۸۱,۲۰۰,۰۰۰",
        image: "images/parfum.jfif",
        discount: "۲٪"
    }
];

let cart = 0;

function renderProducts(containerId, items) {

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    items.forEach((product, index) => {

        container.innerHTML += `
            <div class="product">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <span class="discount">${product.discount}</span>

                <div class="price">
                    ${product.price} تومان
                </div>

                <button onclick="addToCart(event)"
                style="margin-top:15px;background:#ef4056;color:white;
                border:0;padding:9px;border-radius:7px;cursor:pointer;">
                    افزودن به سبد خرید
                </button>

            </div>
        `;

    });

}

renderProducts("amazingProducts", products.slice(0,5));
renderProducts("normalProducts", [...products.slice(5,10)].reverse());

function addToCart(event) {

    event.stopPropagation();

    cart++;

    document.getElementById("cart-count").innerText = cart;

    alert("محصول به سبد خرید اضافه شد!");

}

function showCart() {
    alert("تعداد محصولات سبد خرید: " + cart);
}

function searchProducts() {

    const value = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    renderProducts("normalProducts", filtered);

}

let currentSlide = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

function goSlide(index) {
    showSlide(index);
}

setInterval(() => {
    changeSlide(1);
}, 5000);

