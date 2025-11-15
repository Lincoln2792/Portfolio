async function includePartials() {
  const slots = document.querySelectorAll('[data-include]');
  await Promise.all([...slots].map(async slot => {
    const url = slot.getAttribute('data-include');
    const res = await fetch(url);
    const html = await res.text();
    slot.outerHTML = html;
  }));
}

function initUI() {
  const html = document.documentElement;
  const themeToggle = document.querySelector('[data-action="toggle-theme"]');
  const menuToggle = document.querySelector('[data-action="toggle-menu"]');
  const navLinks = document.querySelector('.nav-links');

  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') html.setAttribute('data-theme', saved);
  function toggleTheme() {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  }
  themeToggle && themeToggle.addEventListener('click', toggleTheme);

  function toggleMenu() { navLinks && navLinks.classList.toggle('show'); }
  menuToggle && menuToggle.addEventListener('click', toggleMenu);
  navLinks && navLinks.addEventListener('click', (e) => {
    if (e.target.matches('a')) navLinks.classList.remove('show');
  });

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if ((path === '' && href.endsWith('index.html')) || href.endsWith(path)) a.classList.add('active');
  });

  const form = document.querySelector('form[data-form="contato"]');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const nome = form.querySelector('input[name="nome"]').value.trim();
      const email = form.querySelector('input[name="email"]').value.trim();
      const msg = form.querySelector('textarea[name="mensagem"]').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const box = document.querySelector('#feedback');

      const erros = [];
      if (!nome) erros.push('Informe seu nome.');
      if (!email || !emailOk) erros.push('E-mail inválido.');
      if (!msg) erros.push('Digite sua mensagem.');

      if (erros.length) {
        box.className = 'alert err';
        box.textContent = 'Corrija os campos: ' + erros.join(' ');
        return;
      }
      box.className = 'alert ok';
      box.textContent = 'Mensagem enviada com sucesso! ✅';
      form.reset();
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

includePartials().then(initUI).catch(() => initUI());
