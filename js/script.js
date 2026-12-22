/* ========================================= */
/* Nav - Active Link on Scroll                */
/* ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    const navLinks = Array.from(document.querySelectorAll('.portfolio-navbar .nav-link'));
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (!navLinks.length || !sections.length) return;

    const setActive = (id) => {
        navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
    };

    const observer = new IntersectionObserver((entries) => {
        const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));

});

/* ========================================= */
/* Projects - Type Filter                     */
/* ========================================= */
/* The bar ships with `hidden`, so with JS off every group simply shows. */

document.addEventListener('DOMContentLoaded', () => {

    const bar = document.querySelector('.project-filters');
    const groups = Array.from(document.querySelectorAll('.project-group'));

    if (!bar || !groups.length) return;

    const buttons = Array.from(bar.querySelectorAll('.project-filter'));
    const cards = Array.from(document.querySelectorAll('.project-group .project-card'));

    // Keep counts in sync with the cards actually on the page.
    buttons.forEach((btn) => {
        const filter = btn.dataset.filter;
        const count = filter === 'all'
            ? cards.length
            : cards.filter((card) => card.dataset.category === filter).length;
        const label = btn.querySelector('.project-filter-count');
        if (label) label.textContent = `(${count})`;
    });

    groups.forEach((group) => {
        const count = group.querySelectorAll('.project-card').length;
        const label = group.querySelector('.project-group-count');
        if (label) label.textContent = `${count} project${count === 1 ? '' : 's'}`;
    });

    const applyFilter = (filter) => {
        buttons.forEach((btn) => {
            btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
        });
        groups.forEach((group) => {
            group.hidden = filter !== 'all' && group.dataset.group !== filter;
        });
    };

    bar.addEventListener('click', (event) => {
        const btn = event.target.closest('.project-filter');
        if (btn) applyFilter(btn.dataset.filter);
    });

    bar.hidden = false;

});

/* ========================================= */
/* Copy Email                                 */
/* ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    const btn = document.querySelector('.copy-email-btn');
    if (!btn) return;

    const label = btn.querySelector('span');
    const icon = btn.querySelector('i');

    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.email);
        } catch {
            return;
        }

        btn.classList.add('is-copied');
        icon.className = 'bi bi-check2';
        label.textContent = 'Copied!';

        setTimeout(() => {
            btn.classList.remove('is-copied');
            icon.className = 'bi bi-clipboard';
            label.textContent = 'Copy Email';
        }, 2000);
    });

});

/* ========================================= */
/* Experience - Earlier Roles Toggle          */
/* ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    const earlierRoles = document.getElementById('earlierRoles');
    const toggleBtn = document.querySelector('.experience-toggle-btn');
    const toggleLabel = toggleBtn ? toggleBtn.querySelector('span') : null;

    if (!earlierRoles || !toggleBtn || !toggleLabel) return;

    earlierRoles.addEventListener('shown.bs.collapse', () => {
        toggleLabel.textContent = 'Show fewer roles';
    });

    earlierRoles.addEventListener('hidden.bs.collapse', () => {
        toggleLabel.textContent = 'Show earlier roles';
    });

});

