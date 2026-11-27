/* =========================================================
   Cierre de gestión y preparación 2027 · Script común
   - Barra de navegación, pie y "anterior / siguiente"
   - Índice lateral y modo presentación de las láminas
   - Instrumento de evaluación (compartido por la página 4 y el cuaderno)
   ========================================================= */

const PAGES = [
  { id: 'inicio', href: 'index.html', n: '', label: 'Inicio', title: 'Cierre de gestión y preparación de 2027' },
  { id: 'rediseno', href: '01-Rediseños Curriculares 2027.html', n: '1', label: 'Rediseños 2027', title: 'Rediseños curriculares 2027' },
  { id: 'pndu', href: '02-PNDU 2024–2033 lo esencial para docentes.html', n: '2', label: 'PNDU', title: 'PNDU 2024–2033' },
  { id: 'indicadores', href: '03-Indicadores PNDU 2027.html', n: '3', label: 'Indicadores', title: 'Indicadores 2027' },
  { id: 'evaluacion', href: '04-Evaluacion_Gestion_2026_Docentes.html', n: '4', label: 'Evaluación', title: 'Evaluación de la gestión 2026' }
];

(function frame() {
  const cur = document.body.dataset.page;
  const i = PAGES.findIndex(p => p.id === cur);
  const enc = h => encodeURI(h);

  const bar = document.createElement('header');
  bar.className = 'topbar';
  bar.innerHTML = `<div class="topbar-in">
    <a class="brand" href="index.html"><img src="00-UCB-LOGO2.png" alt="UCB" class="topbar-logo"><div class="brand-txt"><b>Cierre de gestión y preparación 2027</b><span>UCB · Ciencias Sociales y Humanas</span></div></a>
    <nav class="nav" aria-label="Materiales del retiro">${PAGES.map(p =>
      `<a href="${enc(p.href)}"${p.id === cur ? ' aria-current="page"' : ''}>${p.n ? `<span class="n">${p.n}</span>` : ''}${p.label}</a>`).join('')}</nav>
  </div>`;
  document.body.prepend(bar);

  const main = document.querySelector('[data-pager]');
  if (main && i >= 0) {
    const prev = PAGES[i - 1], next = PAGES[i + 1];
    const pg = document.createElement('nav');
    pg.className = 'pager'; pg.setAttribute('aria-label', 'Recorrido');
    pg.innerHTML =
      (prev ? `<a class="prev" href="${enc(prev.href)}"><small>← Anterior</small><span>${prev.title}</span></a>` : '') +
      (next ? `<a class="next" href="${enc(next.href)}"><small>Siguiente →</small><span>${next.title}</span></a>` : '');
    main.appendChild(pg);
  }

  const foot = document.createElement('footer');
  foot.className = 'site-foot';
  foot.textContent = 'Universidad Católica Boliviana “San Pablo” · Sede Cochabamba · Departamento de Ciencias Sociales y Humanas · Antropología y Filosofía y Letras · Cierre de gestión y preparación 2027 · 27 de noviembre de 2026';
  document.body.appendChild(foot);
})();

/* ---------- Láminas: índice lateral y modo presentación ---------- */
(function deck() {
  const slides = [...document.querySelectorAll('.lamina')];
  if (!slides.length) return;

  const toc = document.querySelector('.toc ol');
  if (toc) {
    toc.innerHTML = slides.map((s, k) =>
      `<li><a href="#${s.id}">${k + 1}. ${s.dataset.short || s.querySelector('h2').textContent}</a></li>`).join('');
    const links = [...toc.querySelectorAll('a')];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    slides.forEach(s => io.observe(s));
  }
  slides.forEach((s, k) => {
    const pg = s.querySelector('.pg'); if (pg) pg.textContent = `${k + 1} / ${slides.length}`;
  });

  let at = 0;
  const bar = document.createElement('div');
  bar.className = 'present-bar';
  bar.innerHTML = '<button data-d="-1" aria-label="Anterior">←</button><span class="cnt"></span><button data-d="1" aria-label="Siguiente">→</button><button data-x>Salir (Esc)</button>';
  document.body.appendChild(bar);
  const show = k => {
    at = Math.max(0, Math.min(slides.length - 1, k));
    slides.forEach((s, j) => s.classList.toggle('current', j === at));
    bar.querySelector('.cnt').textContent = `${at + 1} / ${slides.length}`;
  };
  const start = () => {
    const y = window.scrollY + 120;
    at = Math.max(0, slides.findIndex(s => s.offsetTop + s.offsetHeight > y));
    document.body.classList.add('presenting'); show(at);
    try { document.documentElement.requestFullscreen?.(); } catch (_) {}
  };
  const stop = () => {
    document.body.classList.remove('presenting');
    slides.forEach(s => s.classList.remove('current'));
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (_) {}
    slides[at].scrollIntoView({ behavior: 'instant', block: 'start' });
  };
  document.querySelectorAll('[data-present]').forEach(b => b.addEventListener('click', start));
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.x !== undefined) stop(); else show(at + Number(b.dataset.d));
  });
  document.addEventListener('keydown', e => {
    if (!document.body.classList.contains('presenting')) return;
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); show(at + 1); }
    if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); show(at - 1); }
    if (e.key === 'Escape') stop();
  });
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && document.body.classList.contains('presenting')) stop();
  });
})();

/* ---------- Instrumento de evaluación de la gestión 2026 ---------- */
const EVALUACION = {
  contexto: [
    ['Carrera en la que dictó', ['Antropología', 'Filosofía y Letras', 'Ambas', 'Materias de servicio']],
    ['Semestres con docencia', ['1-2026', '2-2026', 'Ambos']],
    ['Años de docencia en la UCB', ['Menos de 2', '2 a 5', '6 a 10', 'Más de 10']],
    ['Modalidad en la que dictó', ['Presencial', 'Virtual']]
  ],
  escala: ['Muy en desacuerdo', 'En desacuerdo', 'Ni de acuerdo ni en desacuerdo', 'De acuerdo', 'Muy de acuerdo'],
  bloques: [
    ['A', 'Mi desempeño docente en 2026', 'Autoevaluación: responda pensando en su propia práctica.', [
      'Entregué el programa de asignatura y la planificación en los plazos establecidos.',
      'Desarrollé los contenidos y competencias previstos en el programa.',
      'Registré asistencia y calificaciones en el sistema dentro de los plazos.',
      'Usé estrategias de enseñanza activas, centradas en el estudiante.',
      'Evalué por competencias, con criterios que los estudiantes conocían de antemano.',
      'Devolví trabajos y exámenes con retroalimentación oportuna.',
      'Detecté y acompañé a estudiantes con bajo rendimiento o en riesgo de abandono.',
      'Orienté el uso ético y crítico de la inteligencia artificial en mi asignatura.',
      'Participé en actualización disciplinar, pedagógica, tecnológica o en humanismo cristiano.',
      'Investigué, publiqué o presenté trabajos en eventos académicos.',
      'Participé en actividades de la carrera fuera del aula (jornadas, promoción, interacción social).']],
    ['B', 'Dirección y gestión de la carrera', '', [
      'La Dirección comunicó a tiempo la información necesaria (calendario, plazos, resoluciones).',
      'Las orientaciones sobre programas, evaluación y procedimientos fueron claras.',
      'La Dirección estuvo disponible y respondió a mis consultas.',
      'La asignación de materias y horarios fue oportuna y equitativa.',
      'Pude participar en las decisiones importantes de la carrera.',
      'Recibí seguimiento y apoyo pedagógico para mejorar mi docencia.',
      'Los problemas con estudiantes se atendieron con criterio y a tiempo.',
      'Mi trabajo docente fue reconocido por la carrera.']],
    ['C', 'Currículo, rediseño y calidad', '', [
      'Mi asignatura se articula con el perfil de egreso y con las demás materias del semestre.',
      'Hubo coordinación entre los docentes del mismo semestre o área.',
      'Conozco el rediseño curricular 2027 y lo que cambia en mi asignatura.',
      'Estoy informado sobre la autoevaluación y la acreditación de la carrera.',
      'Las modalidades de titulación y el acompañamiento a tesistas funcionaron bien.']],
    ['D', 'Estudiantes y proceso formativo', '', [
      'Los estudiantes mostraron interés, compromiso y asistencia regular.',
      'Los estudiantes llegan con buena lectura y escritura académica.',
      'El rendimiento de mis estudiantes fue satisfactorio.',
      'Los casos de abandono se detectaron y atendieron a tiempo.',
      'Los servicios de apoyo al estudiante (tutoría, bienestar, becas) respondieron cuando se necesitó.']],
    ['E', 'Investigación, interacción social e internacionalización', '', [
      'La carrera ofrece condiciones e incentivos para investigar y publicar.',
      'Los estudiantes tuvieron espacios de investigación (semilleros, sociedad científica, proyectos).',
      'Hubo actividades con la comunidad, instituciones u obras de la Iglesia.',
      'Hubo trabajo conjunto entre Antropología y Filosofía y Letras.',
      'Tuve oportunidades de movilidad, clases espejo o cursos COIL.']],
    ['F', 'Condiciones de trabajo y recursos', '', [
      'Las aulas y el equipamiento fueron adecuados.',
      'Las plataformas virtuales funcionaron bien para mis clases.',
      'Tuve acceso suficiente a biblioteca y bases de datos.',
      'La capacitación que ofreció la Universidad fue pertinente para mi trabajo.',
      'La carga administrativa que se me pidió fue razonable.']],
    ['G', 'Comunidad e identidad', '', [
      'Siento que pertenezco a una comunidad académica.',
      'El trato entre colegas fue cordial y respetuoso.',
      'Los valores de la Universidad se viven en la vida diaria de la carrera.',
      'Estoy dispuesto a asumir compromisos concretos con la carrera en 2027.']]
  ],
  global: ['Semestre 1-2026', 'Semestre 2-2026', 'Gestión de la Dirección de Carrera en 2026', 'Mi propio desempeño docente en 2026'],
  abiertas: [
    'El principal logro de la carrera en 2026 fue:',
    'La mayor dificultad que enfrenté en mi docencia fue:',
    'Algo que la Dirección debe conservar:',
    'Algo que la Dirección debe cambiar o mejorar:',
    'Lo que necesito de la Dirección para mejorar mi docencia en 2027:',
    'Mi propuesta prioritaria para el semestre 1-2027:'],
  formacion: ['Evaluación por competencias', 'Didáctica activa', 'Docencia híbrida y virtual', 'Inteligencia artificial en la docencia',
    'Investigación y publicación', 'Escritura académica', 'Tutoría de tesis', 'Humanismo cristiano'],
  aporte: ['Programas de asignatura del rediseño', 'Normativa interna de la carrera', 'Autoevaluación y acreditación',
    'Investigación y publicaciones', 'Jornadas académicas y conversatorios', 'Promoción y captación de estudiantes',
    'Tutoría y Talleres de Grado', 'Interacción social y proyecto social', 'Internacionalización y movilidad']
};

function renderEvaluacion(el) {
  const E = EVALUACION; let q = 0;
  const lines = n => `<div class="lines">${'<div></div>'.repeat(n)}</div>`;
  const open = (id, txt, n = 2) => `<div class="oq"><label for="${id}">${txt}</label><textarea id="${id}" name="${id}"></textarea>${lines(n)}</div>`;
  const checks = (name, list, type = 'checkbox') => `<div class="opts">${list.map(o =>
    `<label class="opt"><input class="chk" type="${type}" name="${name}" value="${o}">${o}</label>`).join('')}</div>`;
  const scaleHead = last => `<tr><th class="q">Afirmación</th>${[1, 2, 3, 4, 5].map(n => `<th>${n}</th>`).join('')}<th>${last}</th></tr>`;
  const scaleRow = (name, txt) => `<tr><td class="q">${txt}</td>${[1, 2, 3, 4, 5, 'NS'].map(v =>
    `<td><input class="chk" type="radio" name="${name}" value="${v}" aria-label="${v}"></td>`).join('')}</tr>`;

  el.innerHTML = `
  <div class="form-sec">
    <h2><span class="lt">·</span>Datos de contexto</h2>
    <div class="card">${E.contexto.map(([k, ops], j) => `<div class="ctx-row"><span class="k">${k}</span>${checks('ctx' + j, ops, 'radio')}</div>`).join('')}</div>
  </div>
  <div class="scale-key">${E.escala.map((t, j) => `<span><b>${j + 1}</b> ${t}</span>`).join('')}<span><b>NS</b> No sé / no aplica</span></div>
  ${E.bloques.map(([lt, tit, hint, items]) => `
  <div class="form-sec">
    <h2><span class="lt">${lt}</span>${tit}</h2>${hint ? `<p class="hint">${hint}</p>` : ''}
    <div class="tbl-wrap"><table class="lk">${scaleHead('NS')}${items.map(t => { q++; return scaleRow('p' + q, `<span class="no">${q}.</span>${t}`); }).join('')}</table></div>
  </div>`).join('')}
  <div class="form-sec">
    <h2><span class="lt">H</span>Valoración global</h2><p class="hint">1 = muy deficiente · 5 = excelente</p>
    <div class="tbl-wrap"><table class="lk">${scaleHead('No dicté / NS').replace('Afirmación', 'Aspecto')}${E.global.map((t, j) => scaleRow('g' + j, t)).join('')}</table></div>
    <div class="card" style="margin-top:12px">${open('h-dif', 'Si hubo diferencias notorias entre semestres, ¿a qué se debieron?')}</div>
  </div>
  <div class="form-sec">
    <h2><span class="lt">I</span>Lo que sugiero</h2>
    <div class="card">${E.abiertas.map((t, j) => open('s' + j, `${j + 1}. ${t}`)).join('')}</div>
  </div>
  <div class="form-sec">
    <h2><span class="lt">J</span>Formación que necesito en 2027</h2><p class="hint">Marque hasta tres.</p>
    <div class="card">${checks('formacion', E.formacion)}${open('f-otra', 'Otra:', 1)}</div>
  </div>
  <div class="form-sec">
    <h2><span class="lt">K</span>Dónde quiero aportar en 2027</h2><p class="hint">Marque las comisiones o tareas en las que le gustaría participar.</p>
    <div class="card">${checks('aporte', E.aporte)}</div>
  </div>`;

  el.querySelectorAll('input[name="formacion"]').forEach(c => c.addEventListener('change', () => {
    const on = el.querySelectorAll('input[name="formacion"]:checked');
    if (on.length > 3) c.checked = false;
  }));
}
document.querySelectorAll('[data-evaluacion]').forEach(renderEvaluacion);
