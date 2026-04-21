/* ===================== CUSTOM CURSOR ===================== */
const cursor    = document.getElementById('cursor');
const ring      = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a, button, .process-step, .gallery-item, .variety-card, [onclick]').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); ring.classList.add('hover'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); ring.classList.remove('hover'); });
});

/* ===================== FLOATING BEANS ===================== */
(function() {
  const canvas = document.getElementById('beansCanvas');
  const colors = ['oklch(38% 0.07 40)', 'oklch(30% 0.06 38)', 'oklch(44% 0.08 42)'];
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('div');
    b.className = 'bean';
    b.style.left   = Math.random() * 100 + 'vw';
    b.style.width  = (6 + Math.random() * 6) + 'px';
    b.style.height = (9 + Math.random() * 8) + 'px';
    b.style.background = colors[Math.floor(Math.random() * colors.length)];
    b.style.animationDuration = (20 + Math.random() * 30) + 's';
    b.style.animationDelay    = (Math.random() * 20) + 's';
    canvas.appendChild(b);
  }
})();

/* ===================== NAV SCROLL ===================== */
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
  doParallax();
});

/* ===================== PARALLAX ===================== */
function doParallax() {
  const heroBg     = document.getElementById('heroBg');
  const parallaxBg = document.getElementById('parallaxBg');
  const scrollY    = window.scrollY;

  heroBg.style.transform = `scale(1.15) translateY(${scrollY * 0.3}px)`;

  const cta = document.getElementById('parallaxCta');
  if (cta) {
    const rect   = cta.getBoundingClientRect();
    const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * 0.25;
    parallaxBg.style.transform = `translateY(${offset}px)`;
  }
}
doParallax();

/* ===================== SCROLL REVEAL ===================== */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

/* ===================== MOBILE MENU ===================== */
function openMobile()  { document.getElementById('mobileMenu').classList.add('open'); }
function closeMobile() { document.getElementById('mobileMenu').classList.remove('open'); }
document.getElementById('mobileClose').onclick = closeMobile;

/* ===================== FORM ===================== */
function handleForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent       = '¡Enviado! Gracias';
  btn.style.background  = 'var(--green-mid)';
  setTimeout(() => { btn.textContent = 'Enviar mensaje'; btn.style.background = ''; }, 3000);
}

/* ===================== ADMIN PANEL ===================== */
const ADMIN_PASSWORD = 'elcarmen2025';
let adminUnlocked = false;

function openAdmin() {
  document.getElementById('adminOverlay').classList.add('active');
  if (!adminUnlocked) {
    document.getElementById('adminAuth').style.display    = 'block';
    document.getElementById('adminContent').style.display = 'none';
    setTimeout(() => document.getElementById('adminPass').focus(), 100);
  }
}
function closeAdmin() {
  document.getElementById('adminOverlay').classList.remove('active');
}
function checkPass() {
  const val = document.getElementById('adminPass').value;
  if (val === ADMIN_PASSWORD) {
    adminUnlocked = true;
    document.getElementById('adminAuth').style.display    = 'none';
    document.getElementById('adminContent').style.display = 'block';
    document.getElementById('authError').classList.remove('show');
  } else {
    document.getElementById('authError').classList.add('show');
    document.getElementById('adminPass').value = '';
    document.getElementById('adminPass').focus();
  }
}

/* Keyboard shortcut Ctrl+Shift+A */
document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.shiftKey && e.key === 'A') { e.preventDefault(); openAdmin(); }
});

/* URL param ?admin=true */
if (new URLSearchParams(location.search).get('admin') === 'true') openAdmin();

/* Close on backdrop click */
document.getElementById('adminOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeAdmin();
});

/* Tabs */
function switchTab(id) {
  const tabs = ['textos', 'imagenes', 'colores', 'secciones'];
  const idx  = tabs.indexOf(id);
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.admin-tab')[idx].classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
}

/* Apply texts */
function applyTexts() {
  const fields = [
    ['edit-heroTitle',    'heroTitle',    v => v.replace('nubes',  '<em>nubes</em>')],
    ['edit-heroSubtitle', 'heroSubtitle', v => v],
    ['edit-aboutTitle',   'aboutTitle',   v => v.replace('raíces', '<em>raíces</em>')],
    ['edit-aboutText',    'aboutText',    v => v],
    ['edit-aboutQuote',   'aboutQuote',   v => '"' + v + '"'],
    ['edit-variety1Name', 'variety1Name', v => v],
  ];
  fields.forEach(([inputId, targetId, transform]) => {
    const input  = document.getElementById(inputId);
    const target = document.getElementById(targetId);
    if (!input || !target) return;
    const val = input.value;
    if (targetId === 'heroSubtitle' || targetId === 'aboutText') {
      target.textContent = val;
    } else {
      target.innerHTML = transform(val);
    }
  });
  alert('✓ Textos actualizados');
}

/* Colors */
function applyColor(varName, value) {
  document.documentElement.style.setProperty(varName, value);
}
function resetColors() {
  ['--amber', '--gold', '--espresso', '--cream'].forEach(v =>
    document.documentElement.style.removeProperty(v)
  );
}

/* Images */
function changeImage(event, bgId, previewId) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById(bgId).style.backgroundImage = `url('${e.target.result}')`;
    document.getElementById(previewId).src = e.target.result;
  };
  reader.readAsDataURL(file);
}
function changeImgSrc(event, imgId, previewId) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const el = document.getElementById(imgId);
    if (el) el.src = e.target.result;
    document.getElementById(previewId).src = e.target.result;
  };
  reader.readAsDataURL(file);
}

/* Sections visibility */
function toggleSection(id, visible) {
  const el = document.getElementById(id) || document.querySelector('.' + id);
  if (el) el.style.display = visible ? '' : 'none';
}
