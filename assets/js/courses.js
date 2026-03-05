const state = {
    langs: { mg: true, fr: true, en: true },
    tech: 'all',
    level: 'all',
    priceMin: 0,
    priceMax: 300000,
    keyword: ''
};

const MAX_PRICE = 300000;
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

function formatPrice(p) {
    return p.toLocaleString('fr-MG') + ' Ar';
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getActiveLangs() {
    const active = Object.keys(state.langs).filter(l => state.langs[l]);
    return active.length === 0 ? ['mg', 'fr', 'en'] : active;
}

function applyFilters() {
    const langs = getActiveLangs();
    return data.courses.filter(c => {
        if (!langs.includes(c.language)) return false;
        if (state.tech !== 'all' && !c.technologies.includes(state.tech)) return false;
        if (state.level !== 'all' && c.level !== state.level) return false;
        if (c.price < state.priceMin || c.price > state.priceMax) return false;
        if (state.keyword && !c.title.toLowerCase().includes(state.keyword.toLowerCase())) return false;
        return true;
    });
}

function updateCartBadge() {
    const badge = document.querySelector('.cart-badge');
    if (!badge) return;
    if (cart.length > 0) {
        badge.textContent = cart.length;
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
}

function renderCartPanel() {
    const list = document.querySelector('.cart-list');
    const total = document.querySelector('.cart-total-amount');
    if (!list) return;

    list.innerHTML = '';

    if (cart.length === 0) {
        list.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        total.textContent = '';
        document.querySelector('.cart-total-row').style.display = 'none';
        document.querySelector('.cart-confirm-btn').style.display = 'none';
        return;
    }

    document.querySelector('.cart-total-row').style.display = 'flex';
    document.querySelector('.cart-confirm-btn').style.display = 'block';

    cart.forEach(course => {
        const item = document.createElement('div');
        item.className = 'cart-item';
        item.innerHTML = `
            <span class="cart-item-title">${course.title}</span>
            <span class="cart-item-price">${formatPrice(course.price)}</span>
            <button class="cart-item-remove" data-id="${course.id}">🗑</button>
        `;
        list.appendChild(item);
    });

    total.textContent = formatPrice(cart.reduce((sum, c) => sum + c.price, 0));
}

function addToCart(course) {
    if (cart.find(c => c.id === course.id)) {
        alert('This course is already in your cart!');
        return;
    }
    cart.push(course);
    saveCart();
    updateCartBadge();
    renderCartPanel();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart();
    updateCartBadge();
    renderCartPanel();
}

function showToast(msg) {
    const toast = document.querySelector('.cart-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 4000);
}

function renderCourses() {
    const grid = document.querySelector('#courses-grid');
    const noResults = document.querySelector('#no-results');
    const count = document.querySelector('#results-count');
    const filtered = applyFilters();

    grid.innerHTML = '';
    count.textContent = filtered.length + ' course' + (filtered.length !== 1 ? 's' : '') + ' found';

    if (filtered.length === 0) {
        noResults.style.display = 'block';
        grid.style.display = 'none';
        return;
    }

    noResults.style.display = 'none';
    grid.style.display = 'grid';

    filtered.forEach(course => {
        const techBadges = course.technologies.map(t =>
            `<span class="badge-tech">${t}</span>`
        ).join('');

        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-thumb">
                <img src="${course.thumbnail}" alt="" loading="lazy">
                <div class="course-badges">
                    <span class="badge-lang">${course.language.toUpperCase()}</span>
                    ${techBadges}
                </div>
                <span class="badge-level ${course.level}">${course.level}</span>
            </div>
            <div class="course-body">
                <div class="course-title">${course.title}</div>
                <div class="course-price">MGA ${course.price.toLocaleString('fr-MG')}</div>
                <p class="course-desc">${course.description}</p>
                <div class="course-actions">
                    <button class="btn-learn">Learn more</button>
                    <button class="btn-cart" data-id="${course.id}">Add to cart</button>
                </div>
            </div>
        `;
        card.querySelector('.btn-cart').addEventListener('click', () => addToCart(course));
        grid.appendChild(card);
    });
}

function updatePriceLabel() {
    const label = document.querySelector('#price-label');
    label.textContent = (state.priceMin).toFixed(0) + 'Ar  — ' + (state.priceMax).toFixed(0) + ' Ar';
    updateRangeFill();
}


function updateRangeFill() {
    const priceMin = document.querySelector('#price-min');
    const priceMax = document.querySelector('#price-max');
    const fillMin = document.querySelector('#fill-min');
    const fillMax = document.querySelector('#fill-max');

    function updateFills() {
        const min = Number(priceMin.min);
        const max = Number(priceMin.max);

        const valMin = Number(priceMin.value);
        const valMax = Number(priceMax.value);

        const percentMin = ((valMin - min) / (max - min)) * 100;
        const percentMax = ((valMax - min) / (max - min)) * 100;

        fillMin.style.left = '0%';
        fillMin.style.width = percentMin + '%';

        fillMax.style.left = '0%';
        fillMax.style.width = percentMax + '%';
    }

    priceMin.addEventListener('input', updateFills);
    priceMax.addEventListener('input', updateFills);

    updateFills();
}

function resetFilters() {
    state.langs = { mg: true, fr: true, en: true };
    state.tech = 'all';
    state.level = 'all';
    state.priceMin = 0;
    state.priceMax = MAX_PRICE;
    state.keyword = '';

    document.querySelectorAll('.lang-btn').forEach(b => b.classList.add('active'));
    document.querySelector('#tech-filter').value = 'all';
    document.querySelector('#level-filter').value = 'all';
    document.querySelector('#price-min').value = 0;
    document.querySelector('#price-max').value = MAX_PRICE;
    document.querySelector('#keyword-search').value = '';
    updatePriceLabel();
    renderCourses();
}

document.addEventListener('DOMContentLoaded', () => {

    updateCartBadge();
    renderCartPanel();

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            state.langs[lang] = !state.langs[lang];
            btn.classList.toggle('active', state.langs[lang]);
            renderCourses();
        });
    });

    document.querySelector('#tech-filter').addEventListener('change', e => {
        state.tech = e.target.value;
        renderCourses();
    });

    document.querySelector('#level-filter').addEventListener('change', e => {
        state.level = e.target.value;
        renderCourses();
    });

    const rangeMin = document.querySelector('#price-min');
    const rangeMax = document.querySelector('#price-max');

    rangeMin.addEventListener('input', () => {
        state.priceMin = Math.min(parseInt(rangeMin.value), state.priceMax - 5000);
        rangeMin.value = state.priceMin;
        updatePriceLabel();
        renderCourses();
    });

    rangeMax.addEventListener('input', () => {
        state.priceMax = Math.max(parseInt(rangeMax.value), state.priceMin + 5000);
        rangeMax.value = state.priceMax;
        updatePriceLabel();
        renderCourses();
    });

    document.querySelector('#keyword-search').addEventListener('input', e => {
        state.keyword = e.target.value;
        renderCourses();
    });

    document.querySelector('#clear-all').addEventListener('click', resetFilters);
    document.querySelector('#clear-link').addEventListener('click', resetFilters);

    const cartBtn = document.querySelector('.cart button');
    const cartPanel = document.querySelector('.cart-panel');

    cartBtn.addEventListener('click', () => {
        cartPanel.classList.toggle('open');
    });

    document.querySelector('.cart-close').addEventListener('click', () => {
        cartPanel.classList.remove('open');
    });

    document.querySelector('.cart-list').addEventListener('click', e => {
        const btn = e.target.closest('.cart-item-remove');
        if (btn) removeFromCart(parseInt(btn.dataset.id));
    });

    document.querySelector('.cart-confirm-btn').addEventListener('click', () => {
        cart = [];
        saveCart();
        updateCartBadge();
        renderCartPanel();
        cartPanel.classList.remove('open');
        showToast('🎉 Thank you so much for buying our course! We\'ll be in touch shortly. Welcome aboard!');
    });

    updatePriceLabel();
    renderCourses();
});