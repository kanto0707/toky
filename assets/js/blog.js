const POSTS_PER_PAGE = 5;
let currentPage = 1;

function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

function getTotalPages() {
    return Math.ceil(data.posts.length / POSTS_PER_PAGE);
}

function getPostsForPage(page) {
    const start = (page - 1) * POSTS_PER_PAGE;
    return data.posts.slice(start, start + POSTS_PER_PAGE);
}

function renderPosts(page) {
    const container = document.getElementById('posts-container');
    container.innerHTML = '';

    getPostsForPage(page).forEach(post => {
        const card = document.createElement('a');
        card.className = 'post-card';
        card.href = '#';
        card.innerHTML = `
            <img class="post-thumbnail" src="${post.thumbnail}" alt="${post.title}" loading="lazy">
            <div class="post-body">
                <div class="post-title">${post.title}</div>
                <div class="post-date">${formatDate(post.creationDate)}</div>
                <p class="post-description">${post.description}</p>
                <div class="post-tags">${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
            </div>
        `;
        container.appendChild(card);
    });

    renderPagination(page);
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderPagination(page) {
    const totalPages = getTotalPages();
    const container = document.getElementById('posts-container');

    const nav = document.createElement('nav');
    nav.className = 'pagination';

    const prevBtn = document.createElement('button');
    prevBtn.className = 'pagination-btn';
    prevBtn.textContent = '← Prev';
    prevBtn.disabled = page === 1;
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderPosts(currentPage);
        }
    });
    nav.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = 'pagination-page' + (i === page ? ' active' : '');
        btn.textContent = i;
        const pageNum = i;
        btn.addEventListener('click', () => {
            if (currentPage !== pageNum) {
                currentPage = pageNum;
                renderPosts(currentPage);
            }
        });
        nav.appendChild(btn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'pagination-btn';
    nextBtn.textContent = 'Next →';
    nextBtn.disabled = page === totalPages;
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderPosts(currentPage);
        }
    });
    nav.appendChild(nextBtn);

    container.appendChild(nav);
}

function renderArchives() {
    const list = document.getElementById('archives-list');
    data.archives.forEach(archive => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${archive.label}</span>
            <span class="archive-count">${archive.count}</span>
        `;
        li.addEventListener('click', () => {
            console.log('Filter by:', archive.slug);
        });
        list.appendChild(li);
    });
}

function renderYouTube() {
    const container = document.getElementById('youtube-list');
    data.youtubeVideos.forEach(video => {
        const item = document.createElement('a');
        item.className = 'yt-item';
        item.href = `https://www.youtube.com/watch?v=${video.id}`;
        item.target = '_blank';
        item.rel = 'noopener noreferrer';
        item.innerHTML = `
            <div class="yt-thumb">
                <img src="https://img.youtube.com/vi/${video.id}/mqdefault.jpg" alt="${video.title}" loading="lazy">
                <div class="yt-play-icon">
                    <svg viewBox="0 0 68 48" xmlns="http://www.w3.org/2000/svg">
                        <path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.8 0 34 0 34 0S12.2 0 7.5 1.7a8.5 8.5 0 0 0-6 6C0 12.4 0 24 0 24s0 11.6 1.5 16.3a8.5 8.5 0 0 0 6 6C12.2 48 34 48 34 48s21.8 0 26.5-1.7a8.5 8.5 0 0 0 6-6C68 35.6 68 24 68 24s0-11.6-1.5-16.3z" fill="#ff0000"/>
                        <path d="M27 34l18-10-18-10v20z" fill="#ffffff"/>
                    </svg>
                </div>
            </div>
            <div class="yt-title-label">${video.title}</div>
        `;
        container.appendChild(item);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderPosts(currentPage);
    renderArchives();
    renderYouTube();
    initNewsletter();
});

function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    const input = form.querySelector('input');
    const button = form.querySelector('button');

    button.addEventListener('click', e => {
        e.preventDefault();
        const email = input.value.trim();
        if (email && input.checkValidity()) {
            form.innerHTML = `<p class="email-success">You're in. Talk soon</p>`;
        }
    });
}