const drawer = document.querySelector('.menu-drawer');
const menuButton = document.querySelector('.menu-button');
const closeButton = document.querySelector('.drawer-close');
const yearEl = document.getElementById('year');
const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = themeToggle?.querySelector('.toggle-label');
const THEME_KEY = 'ai-theme';

const setTheme = (theme) => {
    document.body.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
    const isLight = theme === 'light';
    themeToggle?.setAttribute('aria-pressed', isLight);
    if (themeLabel) {
        themeLabel.textContent = isLight ? 'Light' : 'Dark';
    }
};

const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');

const initTheme = () => {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) {
        setTheme(stored);
        return;
    }
    setTheme(mediaQuery.matches ? 'light' : 'dark');
};

initTheme();

themeToggle?.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
});

mediaQuery.addEventListener('change', (event) => {
    if (localStorage.getItem(THEME_KEY)) return;
    setTheme(event.matches ? 'light' : 'dark');
});

const setDrawerState = (open) => {
    drawer?.classList.toggle('open', open);
    menuButton?.setAttribute('aria-expanded', open);
    drawer?.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('drawer-open', open);
};

menuButton?.addEventListener('click', () => {
    const isOpen = drawer?.classList.contains('open');
    setDrawerState(!isOpen);
});

closeButton?.addEventListener('click', () => setDrawerState(false));

drawer?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setDrawerState(false)));

yearEl.textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

document.querySelectorAll('.skills-grid article, .tooling-board span, .project-card, .writing-grid article').forEach((el) => {
    observer.observe(el);
});
