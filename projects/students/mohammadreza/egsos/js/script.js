
// فیلتر محصولات
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {

        filterButtons.forEach(btn =>
            btn.classList.remove('active')
        );

        button.classList.add('active');

        const filter = button.dataset.filter;

        products.forEach(product => {
            const category = product.dataset.category;

            if (filter === 'all' || filter === category) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    });
});

// نمایش جزئیات محصول
const modal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

document.querySelectorAll('.detail-btn').forEach(button => {

    button.addEventListener('click', () => {

        modalTitle.textContent = button.dataset.name;
        modalDescription.textContent = button.dataset.description;

        modal.classList.add('active');

    });

});

// بستن پنجره
document.getElementById('closeModal').addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', event => {
    if (event.target === modal) {
        modal.classList.remove('active');
    }
});

// انیمیشن نمایش کارت ها هنگام اسکرول
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.1
});

products.forEach(product => {
    observer.observe(product);
});
