// Sustituye o amplía este array con una carga JSON externa en el futuro.
// Estructura esperada por entrada:
// articulo, delito, libro, titulo, capitulo, seccion, categoria, personaJuridica,
// odio, imprudencia, dolo, gravedad, explicacion.
const penalCodeCards = [
  {
    articulo: '138',
    delito: 'Homicidio',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título I. Del homicidio y sus formas',
    capitulo: 'Capítulo I',
    seccion: '',
    categoria: 'Delitos contra las personas',
    personaJuridica: false,
    odio: false,
    imprudencia: false,
    dolo: true,
    gravedad: 'grave',
    explicacion: 'Castiga matar a otro fuera de los supuestos agravados del asesinato.'
  },
  {
    articulo: '139',
    delito: 'Asesinato',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título I. Del homicidio y sus formas',
    capitulo: 'Capítulo I',
    seccion: '',
    categoria: 'Delitos contra las personas',
    personaJuridica: false,
    odio: false,
    imprudencia: false,
    dolo: true,
    gravedad: 'grave',
    explicacion: 'Homicidio agravado por circunstancias como alevosía, precio, ensañamiento o facilitar otro delito.'
  },
  {
    articulo: '142',
    delito: 'Homicidio imprudente',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título I. Del homicidio y sus formas',
    capitulo: 'Capítulo I',
    seccion: '',
    categoria: 'Delitos contra las personas',
    personaJuridica: false,
    odio: false,
    imprudencia: true,
    dolo: false,
    gravedad: 'grave',
    explicacion: 'Sanciona causar la muerte por imprudencia grave o menos grave.'
  },
  {
    articulo: '147',
    delito: 'Lesiones',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título III. De las lesiones',
    capitulo: 'Capítulo único',
    seccion: '',
    categoria: 'Delitos contra las personas',
    personaJuridica: false,
    odio: false,
    imprudencia: false,
    dolo: true,
    gravedad: 'menos grave',
    explicacion: 'Protege la integridad corporal y la salud física o mental frente a menoscabos típicos.'
  },
  {
    articulo: '234',
    delito: 'Hurto',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título XIII. Delitos contra el patrimonio y contra el orden socioeconómico',
    capitulo: 'Capítulo I. De los hurtos',
    seccion: '',
    categoria: 'Delitos contra el patrimonio',
    personaJuridica: false,
    odio: false,
    imprudencia: false,
    dolo: true,
    gravedad: 'leve / menos grave',
    explicacion: 'Apropiación de cosa mueble ajena sin voluntad de su dueño y sin violencia o intimidación.'
  },
  {
    articulo: '237',
    delito: 'Robo',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título XIII. Delitos contra el patrimonio y contra el orden socioeconómico',
    capitulo: 'Capítulo II. De los robos',
    seccion: '',
    categoria: 'Delitos contra el patrimonio',
    personaJuridica: false,
    odio: false,
    imprudencia: false,
    dolo: true,
    gravedad: 'grave / menos grave',
    explicacion: 'Apoderamiento de cosa mueble ajena con fuerza en las cosas o violencia/intimidación en las personas.'
  },
  {
    articulo: '248',
    delito: 'Estafa',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título XIII. Delitos contra el patrimonio y contra el orden socioeconómico',
    capitulo: 'Capítulo VI. De las defraudaciones',
    seccion: 'Sección 1.ª De las estafas',
    categoria: 'Delitos contra el patrimonio',
    personaJuridica: true,
    odio: false,
    imprudencia: false,
    dolo: true,
    gravedad: 'leve / menos grave / grave',
    explicacion: 'Engaño bastante que provoca error y desplazamiento patrimonial en perjuicio propio o ajeno.'
  },
  {
    articulo: '510',
    delito: 'Delitos de odio',
    libro: 'Libro II. Delitos y sus penas',
    titulo: 'Título XXI. Delitos contra la Constitución',
    capitulo: 'Capítulo IV. De los delitos relativos al ejercicio de los derechos fundamentales y libertades públicas',
    seccion: 'Sección 1.ª',
    categoria: 'Delitos de odio',
    personaJuridica: true,
    odio: true,
    imprudencia: false,
    dolo: true,
    gravedad: 'grave / menos grave',
    explicacion: 'Sanciona conductas de incitación al odio, hostilidad, discriminación o violencia contra grupos protegidos.'
  },
  {
    articulo: '31 bis',
    delito: 'Responsabilidad penal de las personas jurídicas',
    libro: 'Libro I. Disposiciones generales',
    titulo: 'Título II. De las personas criminalmente responsables',
    capitulo: 'Capítulo I',
    seccion: '',
    categoria: 'Personas jurídicas',
    personaJuridica: true,
    odio: false,
    imprudencia: false,
    dolo: false,
    gravedad: 'especial',
    explicacion: 'Establece cuándo una persona jurídica puede responder penalmente por delitos cometidos en su beneficio.'
  },
  {
    articulo: '21',
    delito: 'Circunstancias atenuantes',
    libro: 'Libro I. Disposiciones generales',
    titulo: 'Título I. De la infracción penal',
    capitulo: 'Capítulo IV. De las circunstancias que atenúan la responsabilidad criminal',
    seccion: '',
    categoria: 'Atenuantes',
    personaJuridica: false,
    odio: false,
    imprudencia: false,
    dolo: false,
    gravedad: 'especial',
    explicacion: 'Recoge circunstancias que reducen la responsabilidad criminal, como reparación del daño o dilaciones indebidas.'
  },
  {
    articulo: '22',
    delito: 'Circunstancias agravantes',
    libro: 'Libro I. Disposiciones generales',
    titulo: 'Título I. De la infracción penal',
    capitulo: 'Capítulo IV. De las circunstancias que agravan la responsabilidad criminal',
    seccion: '',
    categoria: 'Agravantes',
    personaJuridica: false,
    odio: true,
    imprudencia: false,
    dolo: false,
    gravedad: 'especial',
    explicacion: 'Incluye agravantes como alevosía, disfraz, precio, reincidencia o motivos discriminatorios.'
  },
  {
    articulo: '13',
    delito: 'Clasificación de delitos',
    libro: 'Libro I. Disposiciones generales',
    titulo: 'Título I. De la infracción penal',
    capitulo: 'Capítulo I. De los delitos',
    seccion: '',
    categoria: 'Delitos leves, menos graves y graves',
    personaJuridica: false,
    odio: false,
    imprudencia: false,
    dolo: false,
    gravedad: 'leve / menos grave / grave',
    explicacion: 'Clasifica las infracciones penales según la gravedad de las penas previstas por la ley.'
  }
];

const filterDefinitions = [
  { id: 'delitos', label: 'Delitos', fn: card => !['Agravantes', 'Atenuantes'].includes(card.categoria) },
  { id: 'titulos', label: 'Títulos', fn: card => Boolean(card.titulo) },
  { id: 'capitulos', label: 'Capítulos', fn: card => Boolean(card.capitulo) },
  { id: 'agravantes', label: 'Agravantes', fn: card => card.categoria === 'Agravantes' },
  { id: 'atenuantes', label: 'Atenuantes', fn: card => card.categoria === 'Atenuantes' },
  { id: 'personas', label: 'Contra personas', fn: card => card.categoria === 'Delitos contra las personas' },
  { id: 'patrimonio', label: 'Contra patrimonio', fn: card => card.categoria === 'Delitos contra el patrimonio' },
  { id: 'odio', label: 'Odio', fn: card => card.odio },
  { id: 'juridicas', label: 'Persona jurídica', fn: card => card.personaJuridica },
  { id: 'imprudentes', label: 'Imprudentes', fn: card => card.imprudencia },
  { id: 'dolosos', label: 'Dolosos', fn: card => card.dolo },
  { id: 'leves', label: 'Leves', fn: card => card.gravedad.includes('leve') },
  { id: 'menos-graves', label: 'Menos graves', fn: card => card.gravedad.includes('menos grave') },
  { id: 'graves', label: 'Graves', fn: card => card.gravedad.includes('grave') && !card.gravedad.includes('menos grave') }
];

const state = {
  deck: [...penalCodeCards],
  index: 0,
  hits: 0,
  misses: 0,
  answered: 0,
  errors: [],
  examAnswers: [],
  selected: null
};

const $ = selector => document.querySelector(selector);
const mode = $('#mode');
const flashcard = $('#flashcard');
const flashcardView = $('#flashcardView');
const quizView = $('#quizView');
const resultsView = $('#resultsView');
const emptyView = $('#emptyView');

function renderFilterChips() {
  $('#filterChips').innerHTML = filterDefinitions.map(filter => `
    <label class="chip"><input type="checkbox" value="${filter.id}" /> ${filter.label}</label>
  `).join('');
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function getSelectedFilters() {
  return [...document.querySelectorAll('#filterChips input:checked')].map(input => input.value);
}

function filterDeck() {
  const articles = $('#articleFilter').value
    .split(',')
    .map(item => item.trim().toLowerCase())
    .filter(Boolean);
  const search = $('#searchFilter').value.trim().toLowerCase();
  const selectedFilters = getSelectedFilters();

  let deck = penalCodeCards.filter(card => {
    const articleMatch = articles.length === 0 || articles.includes(card.articulo.toLowerCase());
    const haystack = `${card.delito} ${card.libro} ${card.titulo} ${card.capitulo} ${card.seccion} ${card.categoria}`.toLowerCase();
    const textMatch = !search || haystack.includes(search);
    const chipMatch = selectedFilters.length === 0 || selectedFilters.some(id => {
      const filter = filterDefinitions.find(item => item.id === id);
      return filter && filter.fn(card);
    });
    return articleMatch && textMatch && chipMatch;
  });

  if (mode.value === 'errors') deck = state.errors.length ? state.errors : [];
  return shuffle(deck);
}

function currentCard() {
  return state.deck[state.index % state.deck.length];
}

function isQuizMode() {
  return ['test', 'exam'].includes(mode.value);
}

function setModeTag() {
  const labels = {
    'article-to-crime': 'Flashcard · artículo → delito',
    'crime-to-article': 'Flashcard · delito → artículo',
    'title-chapter': 'Flashcard · título/capítulo',
    test: 'Preguntas tipo test',
    random: 'Repaso aleatorio',
    errors: 'Repaso por errores',
    exam: 'Modo examen'
  };
  $('#modeTag').textContent = labels[mode.value];
}

function updateStats() {
  const total = state.deck.length || 1;
  const progress = Math.min(100, Math.round((state.answered / total) * 100));
  $('#hits').textContent = state.hits;
  $('#misses').textContent = state.misses;
  $('#percent').textContent = `${progress}%`;
  $('#progressBar').style.width = `${progress}%`;
}

function showView(view) {
  [flashcardView, quizView, resultsView, emptyView].forEach(element => element.classList.add('hidden'));
  view.classList.remove('hidden');
}

function buildPrompt(card) {
  const prompts = {
    'article-to-crime': { kicker: '¿Qué regula?', title: `Artículo ${card.articulo} CP` },
    'crime-to-article': { kicker: '¿Qué artículo es?', title: card.delito },
    'title-chapter': { kicker: 'Ubicación sistemática', title: card.delito },
    random: Math.random() > 0.5 ? { kicker: '¿Qué regula?', title: `Artículo ${card.articulo} CP` } : { kicker: '¿Qué artículo es?', title: card.delito },
    errors: { kicker: 'Repaso de error', title: `Artículo ${card.articulo} CP` }
  };
  return prompts[mode.value] || prompts['article-to-crime'];
}

function renderFlashcard() {
  if (!state.deck.length) return showView(emptyView);
  showView(flashcardView);
  const card = currentCard();
  const prompt = buildPrompt(card);
  flashcard.classList.remove('flipped');
  $('#frontKicker').textContent = prompt.kicker;
  $('#frontTitle').textContent = prompt.title;
  $('#backTitle').textContent = mode.value === 'crime-to-article' ? `Artículo ${card.articulo} CP` : card.delito;
  $('#backMeta').innerHTML = `
    <strong>${card.libro}</strong>
    <span>${card.titulo}</span>
    <span>${card.capitulo}${card.seccion ? ' · ' + card.seccion : ''}</span>
    <span>${card.explicacion}</span>
  `;
  $('#backPills').innerHTML = [
    card.categoria,
    `Gravedad: ${card.gravedad}`,
    card.personaJuridica ? 'Persona jurídica' : 'Sin persona jurídica',
    card.odio ? 'Delito/agravante de odio' : 'No odio',
    card.imprudencia ? 'Admite imprudencia' : 'Doloso/no imprudente'
  ].map(text => `<span class="pill">${text}</span>`).join('');
  updateStats();
}

function makeQuizQuestion(card) {
  const variants = [
    {
      question: `¿Qué delito o contenido principal corresponde al artículo ${card.articulo} CP?`,
      answer: card.delito,
      options: shuffle([card.delito, ...shuffle(penalCodeCards.filter(item => item !== card)).slice(0, 3).map(item => item.delito)])
    },
    {
      question: `¿Qué artículo corresponde a “${card.delito}”?`,
      answer: `Artículo ${card.articulo} CP`,
      options: shuffle([`Artículo ${card.articulo} CP`, ...shuffle(penalCodeCards.filter(item => item !== card)).slice(0, 3).map(item => `Artículo ${item.articulo} CP`)])
    },
    {
      question: `¿En qué título se ubica “${card.delito}”?`,
      answer: card.titulo,
      options: shuffle([card.titulo, ...shuffle([...new Set(penalCodeCards.filter(item => item.titulo !== card.titulo).map(item => item.titulo))]).slice(0, 3)])
    }
  ];
  return variants[Math.floor(Math.random() * variants.length)];
}

function renderQuiz() {
  if (!state.deck.length) return showView(emptyView);
  showView(quizView);
  const card = currentCard();
  state.selected = { card, quiz: makeQuizQuestion(card), answered: false };
  $('#quizQuestion').textContent = state.selected.quiz.question;
  $('#quizFeedback').textContent = 'Selecciona una opción para ver la explicación.';
  $('#quizOptions').innerHTML = state.selected.quiz.options.map(option => `
    <button class="option" type="button">${option}</button>
  `).join('');
  [...document.querySelectorAll('.option')].forEach(button => button.addEventListener('click', () => answerQuiz(button)));
  updateStats();
}

function answerQuiz(button) {
  if (state.selected.answered) return;
  const { card, quiz } = state.selected;
  const isCorrect = button.textContent === quiz.answer;
  state.selected.answered = true;
  state.answered += 1;
  if (isCorrect) {
    state.hits += 1;
    button.classList.add('correct');
    $('#quizFeedback').textContent = `Correcto. ${card.explicacion}`;
  } else {
    state.misses += 1;
    state.errors.push(card);
    button.classList.add('incorrect');
    [...document.querySelectorAll('.option')].find(option => option.textContent === quiz.answer)?.classList.add('correct');
    $('#quizFeedback').textContent = `Incorrecto. Respuesta correcta: ${quiz.answer}. ${card.explicacion}`;
  }
  if (mode.value === 'exam') state.examAnswers.push(isCorrect);
  updateStats();
}

function nextItem() {
  if (!state.deck.length) return;
  if (mode.value === 'exam' && state.index >= state.deck.length - 1 && state.selected?.answered) {
    return showResults();
  }
  state.index = (state.index + 1) % state.deck.length;
  isQuizMode() ? renderQuiz() : renderFlashcard();
}

function markFlashcard(known) {
  if (!state.deck.length) return;
  const card = currentCard();
  state.answered += 1;
  if (known) state.hits += 1;
  else {
    state.misses += 1;
    state.errors.push(card);
  }
  updateStats();
  nextItem();
}

function showResults() {
  const total = state.examAnswers.length || 1;
  const correct = state.examAnswers.filter(Boolean).length;
  const score = Math.round((correct / total) * 100);
  $('#resultsText').textContent = `Has acertado ${correct} de ${total} preguntas. Puntuación final: ${score}%.`;
  showView(resultsView);
}

function startSession() {
  state.deck = filterDeck();
  state.index = 0;
  state.hits = 0;
  state.misses = 0;
  state.answered = 0;
  state.examAnswers = [];
  state.selected = null;
  setModeTag();
  isQuizMode() ? renderQuiz() : renderFlashcard();
  updateStats();
}

function resetAll() {
  $('#articleFilter').value = '';
  $('#searchFilter').value = '';
  document.querySelectorAll('#filterChips input').forEach(input => input.checked = false);
  state.errors = [];
  startSession();
}

renderFilterChips();
$('#startBtn').addEventListener('click', startSession);
$('#resetBtn').addEventListener('click', resetAll);
$('#showAnswerBtn').addEventListener('click', () => flashcard.classList.add('flipped'));
$('#knownBtn').addEventListener('click', () => markFlashcard(true));
$('#unknownBtn').addEventListener('click', () => markFlashcard(false));
$('#nextBtn').addEventListener('click', nextItem);
$('#quizNextBtn').addEventListener('click', nextItem);
$('#repeatErrorsBtn').addEventListener('click', () => { mode.value = 'errors'; startSession(); });
$('#newExamBtn').addEventListener('click', () => { mode.value = 'exam'; startSession(); });
flashcard.addEventListener('click', () => flashcard.classList.toggle('flipped'));
flashcard.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    flashcard.classList.toggle('flipped');
  }
});

startSession();
