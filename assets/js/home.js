(function () {
    if (typeof data === 'undefined') return;

    document.querySelector('#aboutMePart1').textContent = data.aboutMe_part1;
    document.querySelector('#aboutMePart2').textContent = data.aboutMe_part2;

    ['years', 'students', 'topics'].forEach((id, i) => {
        document.querySelector(`#${id}_counter`).textContent = data.overview[i].number;
        document.querySelector(`#${id}_label`).textContent = data.overview[i].label;
    });

    data.homeCourses.forEach((course, i) => {
        document.querySelector(`#tag${i + 1}`).textContent = course.tag;
        document.querySelector(`#title${i + 1}`).textContent = course.title;
        document.querySelector(`#mode${i + 1}`).textContent = course.mode;
        document.querySelector(`#duration${i + 1}`).textContent = course.duration;
    });

    data.experiences.forEach((exp, i) => {
        document.querySelector(`#year${i + 1}`).textContent = exp.year;
        document.querySelector(`#role${i + 1}`).textContent = exp.role;
        document.querySelector(`#org${i + 1}`).textContent = exp.org;
        document.querySelector(`#desc${i + 1}`).textContent = exp.desc;
    });

    function animateCounter(el, target, suffix) {
        const duration = 1400;
        const start = performance.now();
        const isFloat = target !== Math.floor(target);

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = isFloat ? (eased * target).toFixed(1) : Math.round(eased * target);
            el.textContent = current + (suffix || '');
            if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    }

    const counterEls = [
        document.querySelector('#years_counter'),
        document.querySelector('#students_counter'),
        document.querySelector('#topics_counter'),
    ];

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counterEls.forEach((el, i) => {
                    const raw = data.overview[i].number;
                    const value = parseFloat(raw);
                    animateCounter(el, value, suffix);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.4 });

    const watchTarget = counterEls[0]
        ? (counterEls[0].closest('.numbers') || counterEls[0])
        : null;

    if (watchTarget) observer.observe(watchTarget);
})();