/* Contact page: copy email, validated form with inline errors and success state, recruiter FAQ. */
(function () {
  const S = window.SITE;
  const $ = (s) => document.getElementById(s);

  /* Copy email */
  const copyBtn = $('copy');
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(S.owner.email); } catch {
      const r = document.createRange(); r.selectNodeContents($('email'));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('copy'); sel.removeAllRanges();
    }
    copyBtn.querySelector('span').textContent = 'Copied';
    copyBtn.querySelector('use').setAttribute('href', '#i-check');
    setTimeout(() => { copyBtn.querySelector('span').textContent = 'Copy'; copyBtn.querySelector('use').setAttribute('href', '#i-copy'); }, 2000);
  });

  /* Form */
  const wrap = $('form-wrap');
  const formHTML = wrap.innerHTML;
  function bind() {
    const form = $('form');
    const name = $('f-name'); const email = $('f-email'); const msg = $('f-msg'); const count = $('f-count');
    msg.addEventListener('input', () => { count.textContent = `${msg.value.length} / 500`; });
    const setErr = (input, errId, text) => {
      const err = $(errId);
      input.setAttribute('aria-invalid', String(!!text));
      err.hidden = !text;
      err.textContent = text || '';
    };
    const checks = [
      [name, 'e-name', () => (name.value.trim().length < 2 ? 'Enter your name so I know who to reply to' : '')],
      [email, 'e-email', () => (!email.value.trim() ? 'Enter your email address' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? 'Check the email address, it should look like name@company.com' : '')],
      [msg, 'e-msg', () => (msg.value.trim().length < 10 ? 'Write a short message, at least 10 characters' : '')],
    ];
    /* Once a field has shown an error, re-check it as the user fixes it */
    checks.forEach(([input, id, fn]) => input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') setErr(input, id, fn()); }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      checks.forEach(([input, id, fn]) => { const t = fn(); setErr(input, id, t); if (t && !first) first = input; });
      if (first) { first.focus(); return; }
      const reason = form.querySelector('input[name="reason"]:checked').value;
      const n = name.value.trim().split(' ')[0];
      wrap.innerHTML = `<div class="success" tabindex="-1" id="success">
        <span class="check">${S.icon('check')}</span>
        <h3>Thanks, ${S.esc(n)}</h3>
        <p>Your message about “${S.esc(reason.toLowerCase())}” is ready. I'll reply to ${S.esc(email.value.trim())}.</p>
        <button class="btn btn-dark" type="button" id="again">Send another message</button></div>`;
      $('success').focus();
      $('again').addEventListener('click', () => { wrap.innerHTML = formHTML; bind(); $('f-name').focus(); });
    });
  }
  bind();

  /* Recruiter FAQ */
  const faq = [
    ['When can you start?', 'From October 2027.'],
    ['What roles are you looking for?', 'A software developer internship: mobile (Flutter, React Native), full-stack web (Laravel, React, Next.js) or QA and testing.'],
    ['Are you open to relocation or remote work?', 'Yes. I’m based in Malacca, Malaysia (GMT+8) and open to relocation, hybrid or remote.'],
    ['Can I see code samples?', 'My personal and coursework projects are on GitHub at github.com/Shafiqqsukri. Anak2U work is company code, so the Work page describes it instead.'],
  ];
  const list = $('faq-list');
  list.innerHTML = faq.map(([q, a], i) => `<div class="acc-item">
      <h3><button class="acc-btn" type="button" aria-expanded="false" aria-controls="faq-${i}"><span><b>${q}</b></span><i>${S.icon('plus')}</i></button></h3>
      <div class="acc-panel" id="faq-${i}" hidden><p>${a}</p></div></div>`).join('');
  list.addEventListener('click', (e) => {
    const b = e.target.closest('.acc-btn');
    if (!b) return;
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open));
    $(b.getAttribute('aria-controls')).hidden = !open;
  });
})();
