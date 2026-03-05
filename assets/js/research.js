function renderPapers() {
    const container = document.querySelector('#papers-container');
    data.papers.forEach(paper => {
        const card = document.createElement('article');
        card.className = 'paper-card';
        card.innerHTML = `
            <div class="paper-top">
                <div class="paper-tags">${paper.tags.map(t => `<span class="paper-tag">${t.toUpperCase()}</span>`).join('')}</div>
                <span class="paper-date">${paper.publishedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
            </div>
            <h2 class="paper-title">${paper.title}</h2>
            <div class="paper-meta">
                <span class="paper-authors">${paper.authors.join(', ')}</span>
                <span class="italic"> - ${paper.journal}</span>
            </div>
            <p class="paper-abstract">${paper.abstract}</p>
            <a href="${paper.pdfUrl}" target="_blank" rel="noopener noreferrer" class="paper-pdf-link">
                <svg viewBox="0 0 27 27" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v7h7v9H6z"/></svg>
                READ PDF
            </a>
        `;
        container.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderPapers();
});