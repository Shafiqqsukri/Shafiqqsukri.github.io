/* Qualities page: six personal qualities, each with the project that proves it. */
(function () {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);

  /* Personal qualities */
  const qualities = [
    ['bulb', 'Problem solver', 'I look for the bottleneck before writing more code.', 'BatchTranscriber', 'Reel downloads and transcription ran one by one, so I moved them onto a 4-thread executor that processes reels in parallel.'],
    ['bug', 'Detail-oriented tester', 'I check behaviour under load, not only the happy path.', 'API & Performance Testing', 'API tests in Postman and load tests in JMeter against a Mattermost server, plus white-box testing and SonarQube static analysis.'],
    ['repeat', 'Persistent', 'I finish the slow, careful parts of a project.', 'MasakGram', 'I hand-labelled 776 ingredients across 50 cooking reels so five local LLMs could be scored fairly.'],
    ['users', 'Team player', 'I work inside existing codebases and team conventions.', 'Anak2U Sdn. Bhd.', 'Shipped the RPH lesson plan module and fixed Bahasa Indonesia translations across Anak2U’s web and mobile apps with the team.'],
    ['book', 'Curious learner', 'I learn new tools by building something real with them.', 'Food Allergen Predictor', 'Ran seven LLMs on an Android phone through llama.cpp and C++ JNI, then compared accuracy, precision, recall and F1.'],
    ['shuffle', 'Adaptable', 'I move between stacks without slowing the work down.', 'Anak2U Sdn. Bhd.', 'Five contributions across Laravel, Angular, React Native, jQuery and Next.js, from a PCB tax calculator to the AI Academy platform.'],
  ];
  const projects = new Set(qualities.map((q) => q[3]));
  $('#q-facts').innerHTML = [['Qualities', qualities.length], ['Backed by', `${projects.size} projects and roles`, 'sm'], ['Industry', 'Anak2U Sdn. Bhd.', 'sm'], ['Year', 'Final', '']]
    .map(([k, v, c]) => `<div class="fact"><small>${k}</small><b class="${c || ''}">${S.esc(String(v))}</b></div>`).join('');

  $('#quality-cards').innerHTML = qualities.map(([ic, title, claim, where, proof]) => `
    <article class="quality">
      <span class="well">${S.icon(ic)}</span>
      <h3>${title}</h3><p>${claim}</p>
      <div class="proof"><b>Proof: ${S.esc(where)}</b>${S.esc(proof)}</div>
    </article>`).join('');
})();
