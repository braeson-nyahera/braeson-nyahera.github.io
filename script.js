'use strict';

// The document remains readable and navigable if JavaScript is unavailable.
document.documentElement.classList.add('js');
const menuButton = document.querySelector('.hamburger');
const navigation = document.querySelector('.nav-menu');

function closeMenu(returnFocus = false) {
    if (!menuButton || !navigation) return;
    navigation.classList.remove('active');
    menuButton.setAttribute('aria-expanded', 'false');
    if (returnFocus) menuButton.focus();
}
menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation?.classList.toggle('active', expanded);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') closeMenu(true);
});
document.addEventListener('click', event => {
    if (!event.target.closest('.navbar')) closeMenu();
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    closeMenu();
    const hash = link.getAttribute('href');
    if (hash.startsWith('#')) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        }
    }
}));

// Default to the instrument display; remember the visitor's explicit preference.
const themeButton = document.querySelector('.theme-toggle');
function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const label = theme === 'dark' ? 'Switch to paper theme' : 'Switch to dark instrument theme';
    themeButton?.setAttribute('aria-label', label);
    themeButton?.setAttribute('title', label);
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; } catch { /* Storage may be disabled. */ }
applyTheme(savedTheme);
themeButton?.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('theme', theme); } catch { /* Theme still works for this page. */ }
});

if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll('.nav-link').forEach(link => {
                const active = link.getAttribute('href') === `#${entry.target.id}`;
                link.classList.toggle('active', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-15% 0px -50% 0px', threshold: 0 });
    document.querySelectorAll('main > section[id]').forEach(section => sectionObserver.observe(section));
}

// A deterministic local ETL demonstration. These are sample records, not telemetry.
const SAMPLE_ORDERS = [
    { id: 'A001', day: '2026-01-01', city: ' nairobi ', amount: 1200 },
    { id: 'A002', day: '2026-01-01', city: 'MOMBASA', amount: 850 },
    { id: 'A003', day: '2026-01-01', city: 'Nairobi', amount: -200 },
    { id: 'A002', day: '2026-01-01', city: 'MOMBASA', amount: 850 },
    { id: 'A004', day: '2026-01-01', city: 'Nairobi', amount: 600 },
    { id: 'A005', day: '2026-01-01', city: 'nairobi', amount: 350 }
];
const runButton = document.getElementById('run-pipeline');
const pipelineLog = document.getElementById('pipeline-log');
const runState = document.getElementById('run-state');
const pause = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
const padCount = count => String(count).padStart(2, '0');

function setStage(name, state) {
    const node = document.querySelector(`[data-stage="${name}"]`);
    if (!node) return;
    node.dataset.state = state;
    node.querySelector('.node-state').textContent = state === 'done' ? 'DONE' : state === 'running' ? 'RUN' : 'WAIT';
}
async function runPipeline() {
    if (!runButton || runButton.disabled) return;
    runButton.disabled = true;
    runButton.textContent = 'Processing…';
    runState.textContent = 'EXECUTING';
    document.querySelectorAll('[data-stage]').forEach(node => setStage(node.dataset.stage, 'waiting'));
    document.getElementById('output-count').textContent = '—';
    document.getElementById('quality-count').textContent = '—';
    const stepDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650;
    try {
        setStage('ingest', 'running');
        const rows = SAMPLE_ORDERS.map(row => ({ ...row }));
        document.getElementById('input-count').textContent = padCount(rows.length);
        pipelineLog.textContent = `> INGEST: ${rows.length} sample orders loaded from local memory.`;
        await pause(stepDelay);
        setStage('ingest', 'done');

        setStage('validate', 'running');
        const valid = rows.filter(row => typeof row.id === 'string' && row.id.length > 0 &&
            /^\d{4}-\d{2}-\d{2}$/.test(row.day) && typeof row.city === 'string' &&
            row.city.trim().length > 0 && Number.isFinite(row.amount) && row.amount >= 0);
        const rejected = rows.length - valid.length;
        document.getElementById('quality-count').textContent = `${Math.round(valid.length / rows.length * 100)}%`;
        pipelineLog.textContent = `> VALIDATE: ${valid.length}/${rows.length} pass. ${rejected} negative-amount record rejected.`;
        await pause(stepDelay);
        setStage('validate', 'done');

        setStage('transform', 'running');
        const normalized = valid.map(row => ({ ...row, city: row.city.trim().toLowerCase() }));
        const unique = [...new Map(normalized.map(row => [row.id, row])).values()];
        const duplicates = valid.length - unique.length;
        pipelineLog.textContent = `> TRANSFORM: Cities normalized. ${duplicates} duplicate removed; ${unique.length} unique orders.`;
        await pause(stepDelay);
        setStage('transform', 'done');

        setStage('aggregate', 'running');
        const dailyTotals = unique.reduce((totals, row) => {
            totals[row.day] = (totals[row.day] || 0) + row.amount;
            return totals;
        }, {});
        const total = Object.values(dailyTotals).reduce((sum, amount) => sum + amount, 0);
        await pause(stepDelay);
        document.getElementById('output-count').textContent = padCount(Object.keys(dailyTotals).length);
        setStage('aggregate', 'done');
        pipelineLog.textContent = `> COMPLETE: ${unique.length} orders → ${Object.keys(dailyTotals).length} daily summary. KES ${total.toLocaleString('en-KE')}. ${rejected} rejected / ${duplicates} duplicate.`;
        runState.textContent = 'RUN COMPLETE';
    } catch {
        pipelineLog.textContent = '> Execution interrupted. Try running the sample again.';
        runState.textContent = 'RETRY AVAILABLE';
    } finally {
        runButton.disabled = false;
        runButton.textContent = 'Run again ↻';
    }
}
if (runButton) {
    runButton.disabled = false;
    runButton.addEventListener('click', runPipeline);
}

// Keep the existing EmailJS delivery configuration and report the actual outcome.
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const EMAILJS_PUBLIC_KEY = '_r6kMjdcTQJDBGamg';
const EMAILJS_SERVICE_ID = 'service_7ukeyx1';
const EMAILJS_TEMPLATE_ID = 'template_wfwocuw';
if (typeof emailjs !== 'undefined') emailjs.init(EMAILJS_PUBLIC_KEY);

contactForm?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const message = String(data.get('message')).trim();
    if (!name || !message) {
        formStatus.textContent = 'Please enter your name and a message.';
        formStatus.className = 'form-status error';
        return;
    }
    const submit = contactForm.querySelector('[type="submit"]');
    submit.disabled = true;
    submit.textContent = 'Transmitting…';
    formStatus.textContent = '';
    try {
        if (typeof emailjs === 'undefined') throw new Error('Email service unavailable');
        const result = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            to_email: 'braebulimo@gmail.com', from_name: name, from_email: email,
            message, reply_to: email
        });
        if (result.status !== 200) throw new Error('Delivery not confirmed');
        formStatus.textContent = 'Transmission received. Thanks — I’ll get back to you soon.';
        formStatus.className = 'form-status success';
        contactForm.reset();
    } catch {
        formStatus.textContent = 'Message could not be sent. Try again, or email braebulimo@gmail.com directly.';
        formStatus.className = 'form-status error';
    } finally {
        submit.disabled = false;
        submit.textContent = 'Transmit message ↗';
    }
});

// External feed content is untrusted. Use text nodes and allow only Medium HTTPS links.
function mediumArticleURL(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && (url.hostname === 'medium.com' || url.hostname.endsWith('.medium.com')) ? url.href : null;
    } catch { return null; }
}
function makeArticle(article) {
    const url = mediumArticleURL(article.link);
    if (!url || typeof article.title !== 'string') return null;
    const row = document.createElement('article');
    row.className = 'article-card';
    const date = document.createElement('div');
    date.className = 'article-meta';
    const parsedDate = new Date(String(article.pubDate || '').replace(' ', 'T'));
    date.textContent = Number.isNaN(parsedDate.getTime()) ? 'MEDIUM / NOTE' : parsedDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const body = document.createElement('div');
    const heading = document.createElement('h3');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = article.title;
    heading.append(link);
    body.append(heading);
    // Parse in an inert document; never insert feed markup into the live page.
    const parsed = new DOMParser().parseFromString(String(article.description || ''), 'text/html');
    parsed.querySelectorAll('script, style, figcaption').forEach(node => node.remove());
    const excerpt = (parsed.body.textContent || '').replace(/\s+/g, ' ').trim();
    if (excerpt) {
        const paragraph = document.createElement('p');
        paragraph.textContent = excerpt.length > 170 ? `${excerpt.slice(0, 170)}…` : excerpt;
        body.append(paragraph);
    }
    const read = link.cloneNode(false);
    read.className = 'article-read-more';
    read.textContent = 'Read note ↗';
    read.setAttribute('aria-label', `Read ${article.title} on Medium`);
    row.append(date, body, read);
    return row;
}
async function loadMediumArticles() {
    const container = document.getElementById('medium-articles-container');
    if (!container) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    try {
        const feed = encodeURIComponent('https://medium.com/feed/@braebulimo');
        const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${feed}`, { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (data.status !== 'ok' || !Array.isArray(data.items)) return;
        const articles = data.items.map(makeArticle).filter(Boolean).slice(0, 3);
        if (articles.length) container.replaceChildren(...articles);
    } catch { /* The permanent Medium profile link is the honest offline fallback. */ }
    finally { clearTimeout(timeout); }
}
loadMediumArticles();
