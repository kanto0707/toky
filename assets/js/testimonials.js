function buildStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= rating
            ? '<i class="fa-solid fa-star star-red"></i>'
            : '<i class="fa-solid fa-star star-gray"></i>';
    }
    return stars;
}

function renderStudents() {
    const zone = document.querySelector('#studentsCards');
    data.testimonials.filter(t => t.role === 'student').forEach(t => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="profileheader">
                <img class="profileimg" src="${t.thumbnail}" alt="${t.author}">
                <div class="profile">
                    <h3>${t.author}</h3>
                    <p class="role">${t.role}</p>
                </div>
            </div>
            <div class="line"></div>
            <div class="desc"><p>${t.description}</p></div>
            <div class="rating">${buildStars(t.rating)}</div>
        `;
        zone.appendChild(card);
    });
}

function renderCollaborators() {
    const zone = document.querySelector('#collaboratorsCards');
    data.testimonials.filter(t => t.role === 'collaborator').forEach(t => {
        const card = document.createElement('div');
        card.className = 'card2';
        card.innerHTML = `
            <p class="desc2">${t.description}</p>
            <hr>
            <div class="profileheader">
                <img class="profileimg" src="${t.thumbnail}" alt="${t.author}">
                <div class="profile">
                    <h3>${t.author}</h3>
                    <p class="role">COLLABORATOR</p>
                </div>
            </div>
        `;
        zone.appendChild(card);
    });
}

function renderCustomers() {
    const zone = document.querySelector('#customersCards');
    data.testimonials.filter(t => t.role === 'customer').forEach(t => {
        const card = document.createElement('div');
        card.className = 'card3';
        card.innerHTML = `
            <div class="rating">${buildStars(t.rating)}</div>
            <div class="desc"><p>${t.description}</p></div>
            <div class="profileheader">
                <img class="profileimg" src="${t.thumbnail}" alt="${t.author}">
                <div class="profile">
                    <h3>${t.author}</h3>
                    <p class="role">CUSTOMER</p>
                </div>
            </div>
        `;
        zone.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderStudents();
    renderCollaborators();
    renderCustomers();
});