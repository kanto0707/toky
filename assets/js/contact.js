document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#contact-form');
    const success = document.querySelector('#form-success');

    form.addEventListener('submit', e => {
        e.preventDefault();

        const name = form.querySelector('#name').value.trim();
        const email = form.querySelector('#email').value.trim();
        const message = form.querySelector('#message').value.trim();

        if (!name || !email || !message) return;

        form.querySelector('.submit-btn').disabled = true;
        form.querySelector('.submit-btn').textContent = 'SENDING...';

        setTimeout(() => {
            form.reset();
            form.querySelector('.submit-btn').style.display = 'none';
            success.style.display = 'block';
        }, 800);
    });
});