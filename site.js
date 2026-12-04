/* Shared shell for every page: icon sprite, header, mobile menu, search palette, pager, footer. */
(function () {
  const S = window.SITE;
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || 'home';
  const url = (p) => (/^(https?:|mailto:|tel:|#)/.test(p) ? p : root + p);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (id, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  S.url = url; S.esc = esc; S.icon = icon;

  /* Light dismiss for modal dialogs: native via <dialog closedby="any">; this fallback only runs where
     closedby is missing (Safari). It tests the pointer position, not event.target, and needs both the
     press and the release outside so a text-selection drag ending on the backdrop does not close it. */
  S.lightDismiss = (dialog) => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
    dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dialog.close(); });
  };
  S.reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* Lucide-style icons */
  const paths = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    right: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    left: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
    pin: '<path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    captions: '<rect width="18" height="14" x="3" y="5" rx="2"/><path d="M7 15h4M15 15h2M7 11h2M13 11h4"/>',
    mobile: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    fullstack: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    web: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    ai: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    tools: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    testing: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
    bug: '<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    shuffle: '<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h2a4 4 0 0 0 3.3-1.7l5.4-8.6A4 4 0 0 1 16 6h6"/><path d="M2 6h2a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6a4 4 0 0 1-3.3-1.8l-.36-.45"/>',
  };
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${
    Object.entries(paths).map(([k, d]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${d}</symbol>`).join('')}</svg>`);

  /* Header */
  const nav = [['index.html', 'Home', 'home'], ['about.html', 'About', 'about'], ['academic.html', 'Academic', 'academic'], ['work.html', 'Work', 'work'], ['qualities.html', 'Qualities', 'qualities'], ['contact.html', 'Contact', 'contact']];
  const links = nav.map(([h, l, id]) => `<a href="${url(h)}"${id === page ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const header = document.getElementById('site-header');
  header.className = 'site-header';
  header.innerHTML = `<div class="container hdr">
    <a class="logo" href="${url('index.html')}" aria-label="Shafiq Firdaus, home"><span class="logo-mark" aria-hidden="true">SF</span>Shafiq Firdaus</a>
    <nav class="nav" aria-label="Primary">${links}</nav>
    <div class="tools">
      <button class="tool-btn search-btn" type="button" id="open-search" aria-label="Search" aria-haspopup="dialog">${icon('search')}<span class="lbl">Search</span></button>
      <a class="btn btn-dark hire" href="${url('contact.html')}">Hire me</a>
      <button class="tool-btn menu-btn" type="button" id="menu-btn" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}<span class="lbl">Menu</span></button>
    </div>
    <nav class="mobile-menu" id="mobile-menu" aria-label="Primary (mobile)" hidden>${links}<a class="btn btn-dark" href="${url('contact.html')}">Hire me</a></nav>
  </div>`;

  const menuBtn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.innerHTML = open ? `${icon('x')}<span class="lbl">Close</span>` : `${icon('menu')}<span class="lbl">Menu</span>`;
  };
  menuBtn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  /* Search palette */
  document.body.insertAdjacentHTML('beforeend', `<dialog class="palette" id="palette" aria-label="Search the site" closedby="any">
    <div class="pal-input">${icon('search')}
      <label class="sr-only" for="pal-q">Search pages, projects and skills</label>
      <input id="pal-q" type="search" placeholder="Search" autocomplete="off" aria-controls="pal-results" autofocus>
      <button class="pal-esc" type="button" id="pal-close">Esc</button>
    </div>
    <div class="pal-results" id="pal-results" aria-live="polite"></div>
  </dialog>`);
  const ex = S.experiences[0];
  const index = [
    ['Page', 'Home', 'index.html', 'overview start'],
    ['Page', 'About', 'about.html', 'personal details interests agentic ai economy portrait'],
    ['Page', 'Academic', 'academic.html', 'utem education timeline cgpa diploma spm'],
    ['Page', 'Work', 'work.html', 'projects portfolio experience industry'],
    ['Page', 'Contact', 'contact.html', 'email phone whatsapp hire'],
    ['Experience', ex.company, 'work.html#experience', `${ex.company} ${ex.contributions.flatMap((c) => c.stack).join(' ')} RPH PCB AI Academy lesson plan tax localisation`],
    ...S.projects.map((p) => ['Project', p.name, S.href(p), `${p.stack.join(' ')} ${p.cats.map(S.label).join(' ')} ${p.desc}`]),
    ['Page', 'Personal qualities', 'qualities.html', 'qualities problem solver tester persistent team player curious learner adaptable proof'],
    ['Section', 'Resume', 'contact.html#details', 'cv pdf download'],
  ].map(([type, name, href, kw]) => ({ type, name, href, kw }));
  const palette = document.getElementById('palette');
  const q = document.getElementById('pal-q');
  const results = document.getElementById('pal-results');
  const render = () => {
    const t = q.value.trim().toLowerCase();
    const hits = (t ? index.filter((i) => `${i.name} ${i.kw}`.toLowerCase().includes(t)) : index.filter((i) => i.type === 'Page')).slice(0, 8);
    results.innerHTML = hits.length
      ? `<ul>${hits.map((h) => `<li><a href="${url(h.href)}"><span class="pal-type">${h.type}</span>${esc(h.name)}</a></li>`).join('')}</ul>`
      : `<p class="pal-empty">No matches for “${esc(q.value.trim())}”. Try “Flutter”, “testing” or “UTeM”.</p>`;
  };
  const openPalette = () => { q.value = ''; render(); palette.showModal(); };
  document.getElementById('open-search').addEventListener('click', openPalette);
  document.getElementById('pal-close').addEventListener('click', () => palette.close());
  results.addEventListener('click', (e) => { if (e.target.closest('a')) palette.close(); });
  S.lightDismiss(palette);
  q.addEventListener('input', render);
  q.addEventListener('keydown', (e) => {
    const first = results.querySelector('a');
    if (e.key === 'Enter' && first) { e.preventDefault(); first.click(); }
    if (e.key === 'ArrowDown' && first) { e.preventDefault(); first.focus(); }
  });
  results.addEventListener('keydown', (e) => {
    const a = [...results.querySelectorAll('a')];
    const i = a.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && i < a.length - 1) { e.preventDefault(); a[i + 1].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? a[i - 1] : q).focus(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !palette.open && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openPalette(); }
  });

  /* Pager: Home → About → Academic → Work → Qualities → Contact → Home */
  const order = [['home', 'Home', 'index.html'], ['about', 'About', 'about.html'], ['academic', 'Academic', 'academic.html'], ['work', 'Work', 'work.html'], ['qualities', 'Qualities', 'qualities.html'], ['contact', 'Contact', 'contact.html']];
  const pager = document.getElementById('pager');
  if (pager) {
    const key = document.body.dataset.pager || page;
    const i = order.findIndex((o) => o[0] === key);
    const prev = order[(i - 1 + order.length) % order.length];
    const next = order[(i + 1) % order.length];
    pager.className = 'pager';
    pager.setAttribute('aria-label', 'Previous and next page');
    pager.innerHTML = `<a href="${url(prev[2])}"><small>${icon('left')}Previous</small><b>${prev[1]}</b></a>
      <a class="next" href="${url(next[2])}"><small>Next${icon('right')}</small><b>${next[1]}</b></a>`;
  }

  /* Footer */
  const o = S.owner;
  const footer = document.getElementById('site-footer');
  footer.className = 'site-footer';
  footer.innerHTML = `<div class="container">
    <div class="foot">
      <div class="foot-brand"><a class="logo" href="${url('index.html')}"><span class="logo-mark" aria-hidden="true">SF</span>Shafiq Firdaus</a>
        <p>Final-year software development student at UTeM, building mobile apps, full-stack systems and local-AI tools</p></div>
      <div><h2>Explore</h2><ul><li><a href="${url('about.html')}">About</a></li><li><a href="${url('academic.html')}">Academic</a></li><li><a href="${url('work.html')}">Work</a></li><li><a href="${url('qualities.html')}">Qualities</a></li></ul></div>
      <div><h2>Connect</h2><ul><li><a href="${url('contact.html')}">Contact</a></li><li><a href="${o.github}" rel="noopener">GitHub</a></li><li><a href="mailto:${o.email}">Email</a></li></ul></div>
      <div><h2>More</h2><ul><li><a href="${url(o.resume)}" download>Resume</a></li><li><a href="#top">Back to top</a></li></ul></div>
    </div>
    <div class="foot-bar"><span>© 2026 ${o.name}</span><span>Built with HTML, CSS and JavaScript</span></div>
  </div>`;
})();
