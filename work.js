/* Work page: facts, Industry Experience (from SITE.experiences), searchable project grid/list. */
(function () {
  const S = window.SITE;
  const { esc, icon } = S;
  const $ = (s) => document.querySelector(s);
  const P = S.projects;
  const chipsList = (arr) => `<ul class="chip-s">${arr.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

  $('#work-facts').innerHTML = [
    ['Projects', P.length],
    ['Platforms', 'Mobile, web, CLI', 'sm'],
    ['With local AI', P.filter((p) => p.cats.includes('ai')).length],
    ['Industry', S.experiences.map((e) => e.company.replace(' Sdn. Bhd.', '')).join(', '), 'sm'],
  ].map(([k, v, c]) => `<div class="fact"><small>${k}</small><b class="${c || ''}">${esc(v)}</b></div>`).join('');

  /* Industry Experience: company header, then a ruled list of contributions, current work first. */
  const dot = '<span class="ongoing">Ongoing</span>';
  $('#exp-list').innerHTML = S.experiences.map((x) => {
    const items = [...x.contributions].sort((m, n) => (n.ongoing ? 1 : 0) - (m.ongoing ? 1 : 0));
    return `<article class="exp" aria-labelledby="exp-${x.id}">
      <header class="exp-head">
        <div>
          <h3 id="exp-${x.id}">${esc(x.company)}</h3>
          <p class="exp-role">${esc(x.role)}</p>
          <p class="exp-intro">${esc(x.intro)}</p>
        </div>
        <div class="exp-tech"><h4>Tech used</h4>${chipsList(x.tech)}</div>
      </header>
      <h4 class="sr-only">What I worked on</h4>
      <ol class="contribs">${items.map((c) => `
        <li class="contrib${c.ongoing ? ' is-now' : ''}">
          <div class="contrib-name"><h5>${esc(c.name)}</h5>${c.ongoing ? dot : ''}</div>
          <p class="contrib-desc">${esc(c.description)}</p>
          <p class="contrib-stack"><span class="sr-only">Stack: </span>${esc(c.stack.join(' · '))}</p>
        </li>`).join('')}</ol>
    </article>`;
  }).join('');

  /* Projects: search + chips + grid/list */
  const cats = [{ id: 'all', chip: 'All' }, ...S.categories];
  let active = 'all';
  let view = 'grid';
  const q = $('#q');
  const chips = $('#chips');
  chips.innerHTML = cats.map((c) => `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${c.id === active}">${c.chip}</button>`).join('');

  const linkFor = (p) => (p.slug === 'explore-anak2u' ? S.href(p) : '');
  const card = (p) => {
    const href = linkFor(p);
    const tag = href ? `a href="${href}"` : 'article';
    return `<${tag} class="gcard" id="${p.slug}">
      <div style="position:relative">${window.art(p, '3x2')}<span class="cat-pill">${S.label(p.cats[0])}</span></div>
      <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></${href ? 'a' : 'article'}>`;
  };
  const row = (p) => {
    const href = linkFor(p);
    const tag = href ? `a href="${href}"` : 'div';
    return `<${tag} class="lrow" id="${p.slug}">
      <span><b>${esc(p.name)}</b><small>${esc(p.type)}</small></span>
      <span class="stack">${esc(p.stack.join(' · '))}</span>
      <span class="ctx">${esc(p.context)}</span>
      ${href ? icon('right') : '<span></span>'}</${href ? 'a' : 'div'}>`;
  };

  function render() {
    const term = q.value.trim().toLowerCase();
    const shown = P.filter((p) => (active === 'all' || p.cats.includes(active))
      && (!term || `${p.name} ${p.stack.join(' ')} ${p.desc}`.toLowerCase().includes(term)));
    $('#status').textContent = `Showing ${shown.length} of ${P.length} projects`;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.cat === active)));
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    if (!shown.length) {
      $('#results').innerHTML = `<div class="empty"><p>No projects match “${esc(q.value.trim() || S.label(active))}”</p>
        <button class="btn btn-ghost" type="button" id="clear">Clear search and filters</button></div>`;
      return;
    }
    $('#results').innerHTML = view === 'grid' ? `<div class="grid">${shown.map(card).join('')}</div>` : `<div class="list">${shown.map(row).join('')}</div>`;
  }

  q.addEventListener('input', render);
  chips.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) { active = c.dataset.cat; render(); } });
  document.querySelector('.segmented.view').addEventListener('click', (e) => { const b = e.target.closest('[data-view]'); if (b) { view = b.dataset.view; render(); } });
  $('#results').addEventListener('click', (e) => {
    if (e.target.closest('#clear')) { q.value = ''; active = 'all'; render(); q.focus(); }
  });
  render();

  /* Deep links like work.html#masakgram scroll after render */
  if (location.hash) { const t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
})();
