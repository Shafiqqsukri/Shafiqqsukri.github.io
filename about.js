/* About page: hero portrait. */
(function () {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);

  /* Portrait: uses the first of these files that exists; otherwise the SF mark stays */
  const portrait = $('#portrait');
  const sources = ['public/images/projects/Shafiq_transparent.png', ...['webp', 'jpg', 'jpeg', 'png'].map((ext) => `public/images/portrait.${ext}`)].map(S.url);
  const tryPhoto = (i) => {
    if (i >= sources.length) return;
    const img = new Image();
    img.alt = 'Portrait of Shafiq Firdaus';
    img.decoding = 'async';
    img.onload = () => { portrait.append(img); portrait.classList.add('has-photo'); };
    img.onerror = () => tryPhoto(i + 1);
    img.src = sources[i];
  };
  tryPhoto(0);
})();
