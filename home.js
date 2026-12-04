/* Home page: hero montage, category tiles, top projects carousel, filterable grid. */
(function () {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const { esc, icon } = S;

  /* Hero: real screenshots, cropped to the phone so the mockup background never shows */
  $('#montage').innerHTML = S.projects.filter((p) => p.imageTall)
    .map((p) => `<div class="shot-phone"><img src="${S.url(p.imageTall)}" alt="" width="1200" height="1500" fetchpriority="high"></div>`).join('');
  $('#spot-art').innerHTML = window.preview('masakgram');

  /* Category tiles, counts computed from data */
  $('#tiles').innerHTML = S.categories.map((c) => {
    const n = S.projects.filter((p) => p.cats.includes(c.id)).length;
    return `<button class="tile" type="button" data-cat="${c.id}">
      <span class="well">${icon(c.id)}</span>
      <span><b>${c.label}</b><small>${n} ${n === 1 ? 'project' : 'projects'}</small></span></button>`;
  }).join('');

  /* Carousel: Anak2U experience first, then top projects (Explore Anak2U is covered by the experience card) */
  const ex = S.experiences[0];
  const exCard = `<a class="pcard" href="work.html#experience">
      <div style="position:relative">${window.art({ name: ex.company, tone: 'ink', shot: ex.image, shotAlt: ex.imageAlt }, '4x5')}<span class="cat-pill">Industry experience</span></div>
      <h3>${esc(ex.company)}</h3><p class="role">${esc(ex.role)}</p><p>${esc(ex.short)}</p>
      <span class="go">View experience ${icon('right')}</span></a>`;
  const track = $('#track');
  track.innerHTML = exCard + S.projects.filter((p) => p.top && p.slug !== 'explore-anak2u').map((p) => `
    <a class="pcard" href="${S.href(p)}">
      <div style="position:relative">${window.art(p, '4x5')}<span class="cat-pill">${S.label(p.cats[0])}</span></div>
      <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p></a>`).join('');
  document.querySelectorAll('.arrow').forEach((b) => b.addEventListener('click', () => {
    track.scrollBy({ left: Number(b.dataset.dir) * 0.8 * track.clientWidth, behavior: S.reduceMotion.matches ? 'auto' : 'smooth' });
  }));

  /* All projects with filter chips */
  let active = 'all';
  const chips = $('#chips');
  chips.innerHTML = [{ id: 'all', label: 'All' }, ...S.categories].map((c) =>
    `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${c.id === active}">${c.label}</button>`).join('');
  function render() {
    const shown = active === 'all' ? S.projects : S.projects.filter((p) => p.cats.includes(active));
    $('#grid').innerHTML = shown.map((p) => `
      <a class="gcard" href="${S.href(p)}">${window.art(p, '3x2')}
        <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
        <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></a>`).join('');
    $('#status').textContent = `Showing ${shown.length} of ${S.projects.length} projects`;
    chips.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.cat === active)));
  }
  chips.addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) { active = c.dataset.cat; render(); } });
  $('#tiles').addEventListener('click', (e) => {
    const t = e.target.closest('.tile');
    if (!t) return;
    active = t.dataset.cat;
    render();
    $('#all').scrollIntoView({ block: 'start' });
  });
  render();
})();
