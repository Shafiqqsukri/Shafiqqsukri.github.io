/* Code-drawn project previews (phones and browser windows with plausible content).
   A real screenshot wins: art() first tries public/images/projects/<slug>-wide.webp / -tall.webp
   and falls back to the drawing if the file is missing. */
(function () {
  const phone = (inner, cls = '') => `<div class="phone"><div class="screen"><div class="sc ${cls}">${inner}</div></div></div>`;
  const win = (title, inner, cls = '') => `<div class="win ${cls}"><div class="win-bar"><i></i><i></i><i></i><span>${title}</span></div><div class="wb">${inner}</div></div>`;

  const ccHome = (cls = '') => phone(`
    <div class="sc-top"><span class="sc-title">Today</span><span class="sc-meta">Thu, 4 Dec</span></div>
    <div class="sos"><strong>SOS</strong><small>Hold to call</small></div>
    <div class="sc-lbl">Medication</div>
    <div class="sc-row"><i class="sc-dot on"></i><b>Metformin 500 mg</b><span>8:00</span></div>
    <div class="sc-row"><i class="sc-dot"></i><b>Amlodipine 5 mg</b><span>13:00</span></div>
    <div class="sc-row"><i class="sc-dot"></i><b>Atorvastatin 20 mg</b><span>21:00</span></div>`, cls);

  const screens = {
    careconnect: () => ccHome(),
    'allergen-predictor': () => phone(`
      <div class="sc-top"><span class="sc-title">Scan result</span></div>
      <div class="label">Ingredients: <mark>wheat flour</mark>, sugar, palm oil, <mark>peanut</mark>, <mark>milk powder</mark>, salt, emulsifier</div>
      <div class="sc-lbl">Allergens</div>
      <div class="sc-row"><i class="sc-dot on"></i><b>Peanut</b><span class="hit">Found</span></div>
      <div class="sc-row"><i class="sc-dot on"></i><b>Milk</b><span class="hit">Found</span></div>
      <div class="sc-row"><i class="sc-dot on"></i><b>Gluten</b><span class="hit">Found</span></div>
      <div class="sc-row"><i class="sc-dot"></i><b>Soy</b><span>Not found</span></div>`),

    masakgram: () => win('MasakGram · reel 23 of 50', `
      <span class="wb-lbl">Transcript</span>
      <p class="transcript">…masukkan <mark>bawang merah</mark>, <mark>bawang putih</mark> dengan <mark>serai</mark>, tumis sampai naik bau, lepas tu tuang <mark>santan</mark> dan sikit <mark>garam</mark>…</p>
      <span class="wb-lbl">Extracted ingredients</span>
      <div class="wchips"><span>bawang merah</span><span>bawang putih</span><span>serai</span><span>santan</span><span>garam</span></div>
      <p class="wfoot">Scored against 776 hand-labelled ingredients</p>`),

    batchtranscriber: () => win('batchtranscriber', `
      <span class="cmd">java -jar batch.jar reels.txt --threads 4</span>
      <div class="tl"><b>T1</b><span>reel_021.mp4</span><em>done</em></div>
      <div class="tl"><b>T2</b><span>reel_022.mp4</span><em class="run">transcribing</em></div>
      <div class="tl"><b>T3</b><span>reel_023.mp4</span><em class="run">downloading</em></div>
      <div class="tl"><b>T4</b><span>reel_024.mp4</span><em class="run">transcribing</em></div>
      <span class="wfoot">21 done · 3 running · 26 queued</span>`),

    'api-testing': () => win('Mattermost API · Postman collection', `
      <div class="req"><i>GET</i><span>/api/v4/users/me</span><b>200</b></div>
      <div class="req"><i>POST</i><span>/api/v4/posts</span><b>201</b></div>
      <div class="req"><i>GET</i><span>/api/v4/channels/{id}</span><b>200</b></div>
      <div class="req"><i>PUT</i><span>/api/v4/users/{id}/patch</span><b>200</b></div>
      <div class="req"><i>DEL</i><span>/api/v4/posts/{id}</span><b>200</b></div>`),
  };

  /* A real screenshot in a browser frame */
  const shot = (src, alt, title) => `<div class="win shotwin"><div class="win-bar"><i></i><i></i><i></i><span>${title}</span></div><img src="${src}" alt="${alt}" loading="lazy"></div>`;

  window.preview = (slug) => (screens[slug] ? screens[slug]() : '');

  /* Card art box: ratio '4x5' | '3x2'. Uses p.image (framed mockup) or p.shot (raw screenshot) when set, else the drawing with an optional real image on top. */
  window.art = (p, ratio, extra = '') => {
    const S = window.SITE;
    const tall = ratio === '4x5' && p.imageTall;
    const inner = p.image
      ? `<img class="real" src="${S.url(tall ? p.imageTall : p.image)}" alt="${S.esc(p.imageAlt || p.name)}" width="${tall ? 1200 : 1600}" height="${tall ? 1500 : 1000}" loading="lazy">`
      : p.shot
      ? shot(S.url(p.shot), S.esc(p.shotAlt || p.name), S.esc(p.name))
      : `${window.preview(p.slug)}<img class="real" src="${S.url(`public/images/projects/${p.slug}-${ratio === '4x5' ? 'tall' : 'wide'}.webp`)}" alt="" loading="lazy" onerror="this.remove()">`;
    return `<div class="art art-${ratio} ${p.tone || ''}" role="img" aria-label="Preview of ${S.esc(p.name)}">${inner}${extra}</div>`;
  };
})();
