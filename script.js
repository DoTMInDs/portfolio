/* ============================
   ESMOND ABBAN PORTFOLIO
   script.js — All Interactivity
   ============================ */

// ─────────────────────────────
// 1. TYPED TEXT EFFECT
// ─────────────────────────────
const typedTexts = [
    'Full Stack Solutions.',
    'Beautiful UIs.',
    'Robust APIs.',
    'Scalable Backends.',
    'Seamless Experiences.',
    'Clean Code.',
];

let tIdx = 0, cIdx = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
    if (!typedEl) return;
    const cur = typedTexts[tIdx];
    if (deleting) {
        typedEl.textContent = cur.substring(0, cIdx - 1);
        cIdx--;
    } else {
        typedEl.textContent = cur.substring(0, cIdx + 1);
        cIdx++;
    }
    let speed = deleting ? 55 : 95;
    if (!deleting && cIdx === cur.length) { speed = 2200; deleting = true; }
    else if (deleting && cIdx === 0)      { deleting = false; tIdx = (tIdx + 1) % typedTexts.length; speed = 450; }
    setTimeout(type, speed);
}
type();


// ─────────────────────────────
// 2. STICKY NAV + ACTIVE LINK
// ─────────────────────────────
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    // Scrolled glass state
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Active section highlight
    const scrollMid = window.scrollY + window.innerHeight / 2;
    sections.forEach(section => {
        const top = section.offsetTop;
        const bot = top + section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) link.classList.toggle('active', scrollMid >= top && scrollMid < bot);
    });
}, { passive: true });


// ─────────────────────────────
// 3. HAMBURGER MENU
// ─────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const h1 = document.getElementById('h1');
const h2 = document.getElementById('h2');
const h3 = document.getElementById('h3');
let menuOpen = false;

function toggleMenu(force) {
    menuOpen = force !== undefined ? force : !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    h1.style.transform = menuOpen ? 'rotate(45deg) translate(4px, 4px)'  : '';
    h2.style.opacity   = menuOpen ? '0' : '';
    h3.style.transform = menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : '';
}

hamburger.addEventListener('click', () => toggleMenu());
document.querySelectorAll('#mobile-menu .nav-link').forEach(l =>
    l.addEventListener('click', () => toggleMenu(false))
);


// ─────────────────────────────
// 4. SMOOTH SCROLL (all anchors)
// ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});


// ─────────────────────────────
// 5. SCROLL REVEAL
// ─────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Trigger hero reveals immediately on load
window.addEventListener('load', () => {
    document.querySelectorAll('#home .reveal').forEach((el, i) =>
        setTimeout(() => el.classList.add('visible'), 200 + i * 140)
    );
});


// ─────────────────────────────
// 6. SKILL BARS
// ─────────────────────────────
function animateBars(container) {
    (container || document).querySelectorAll('.skill-item').forEach(item => {
        const pct  = item.getAttribute('data-skill');
        const fill = item.querySelector('.skill-fill');
        if (fill) setTimeout(() => { fill.style.width = pct + '%'; }, 180);
    });
}

const skillsSection = document.getElementById('skills');
let barsTriggered = false;
const barsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !barsTriggered) {
        barsTriggered = true;
        const active = document.querySelector('.tab-content:not(.hidden)');
        animateBars(active);
    }
}, { threshold: 0.2 });
if (skillsSection) barsObserver.observe(skillsSection);


// ─────────────────────────────
// 7. SKILL TABS
// ─────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');

        // Buttons
        document.querySelectorAll('.tab-btn').forEach(b => {
            b.classList.remove('tab-active');
            b.classList.add('glass', 'text-gray-400');
        });
        btn.classList.add('tab-active');
        btn.classList.remove('glass', 'text-gray-400');

        // Content
        document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
        const content = document.getElementById('content-' + tab);
        if (content) {
            content.classList.remove('hidden');
            // Reset fills then animate
            content.querySelectorAll('.skill-fill').forEach(f => f.style.width = '0');
            setTimeout(() => animateBars(content), 80);
            // Re-observe reveals in this tab
            content.querySelectorAll('.reveal:not(.visible)').forEach(el => {
                el.classList.add('visible');
            });
        }
    });
});

// Initial bar animation after a short delay
setTimeout(() => animateBars(document.getElementById('content-backend')), 1000);


// ─────────────────────────────
// 8. CONTACT FORM
// ─────────────────────────────
const form    = document.getElementById('contact-form');
const success = document.getElementById('form-success');
const errBox  = document.getElementById('form-error');
const submitBtn = document.getElementById('form-submit');

form.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('f-name').value.trim();
    const email   = document.getElementById('f-email').value.trim();
    const message = document.getElementById('f-message').value.trim();
    const subject = document.getElementById('f-subject').value.trim();

    errBox.classList.add('hidden');
    success.classList.add('hidden');

    if (!name || !email || !message) {
        errBox.classList.remove('hidden');
        return;
    }

    // Simulate send (mailto fallback)
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
        submitBtn.textContent = 'Send Message →';
        submitBtn.disabled = false;
        success.classList.remove('hidden');
        form.reset();
        setTimeout(() => success.classList.add('hidden'), 5500);

        // Open mailto as real delivery method
        window.location.href =
            `mailto:esmondabban3@gmail.com` +
            `?subject=${encodeURIComponent(subject || 'Portfolio Enquiry')}` +
            `&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;
    }, 1100);
});


// ─────────────────────────────
// 9. DYNAMIC YEAR (footer)
// ─────────────────────────────
// (Hardcoded to 2026 in HTML — update if needed)
