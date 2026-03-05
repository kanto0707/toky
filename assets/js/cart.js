document.addEventListener('DOMContentLoaded', () => {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');

    const badge        = document.querySelector('.cart-badge');
    const cartBtn      = document.querySelector('.cart button');
    const cartPanel    = document.querySelector('.cart-panel');
    const cartClose    = document.querySelector('.cart-close');
    const cartList     = document.querySelector('.cart-list');
    const cartTotal    = document.querySelector('.cart-total-amount');
    const cartTotalRow = document.querySelector('.cart-total-row');
    const cartConfirm  = document.querySelector('.cart-confirm-btn');
    const cartToast    = document.querySelector('.cart-toast');

    function formatPrice(p) {
        return p.toLocaleString('fr-MG') + ' Ar';
    }

    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function updateBadge() {
        if (!badge) return;
        if (cart.length > 0) {
            badge.textContent = cart.length;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    }

    function renderPanel() {
        if (!cartList) return;
        cartList.innerHTML = '';

        if (cart.length === 0) {
            cartList.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
            if (cartTotal)    cartTotal.textContent = '';
            if (cartTotalRow) cartTotalRow.style.display = 'none';
            if (cartConfirm)  cartConfirm.style.display = 'none';
            return;
        }

        if (cartTotalRow) cartTotalRow.style.display = 'flex';
        if (cartConfirm)  cartConfirm.style.display = 'block';

        cart.forEach(course => {
            const item = document.createElement('div');
            item.className = 'cart-item';
            item.innerHTML = `
                <span class="cart-item-title">${course.title}</span>
                <span class="cart-item-price">${formatPrice(course.price)}</span>
                <button class="cart-item-remove" data-id="${course.id}">🗑</button>
            `;
            cartList.appendChild(item);
        });

        if (cartTotal) cartTotal.textContent = formatPrice(cart.reduce((s, c) => s + c.price, 0));
    }

    function showToast(msg) {
        if (!cartToast) return;
        cartToast.textContent = msg;
        cartToast.classList.add('visible');
        setTimeout(() => cartToast.classList.remove('visible'), 4000);
    }

    if (cartBtn && cartPanel) {
        cartBtn.addEventListener('click', () => cartPanel.classList.toggle('open'));
    }

    if (cartClose && cartPanel) {
        cartClose.addEventListener('click', () => cartPanel.classList.remove('open'));
    }

    if (cartList) {
        cartList.addEventListener('click', e => {
            const btn = e.target.closest('.cart-item-remove');
            if (!btn) return;
            cart = cart.filter(c => c.id !== parseInt(btn.dataset.id));
            saveCart();
            updateBadge();
            renderPanel();
        });
    }

    if (cartConfirm) {
        cartConfirm.addEventListener('click', () => {
            cart = [];
            saveCart();
            updateBadge();
            renderPanel();
            if (cartPanel) cartPanel.classList.remove('open');
            showToast('🎉 Thank you! We\'ll be in touch shortly. Welcome aboard!');
        });
    }

    updateBadge();
    renderPanel();
});