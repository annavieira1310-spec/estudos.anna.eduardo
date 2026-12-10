// Foco — lógica da aplicação em ES modules, sem dependências externas.
const STORAGE_KEY = 'foco-study-planner-v1';
const THEME_KEY = 'foco-study-theme-v1';
const STATUSES = ['progress', 'review', 'done'];
const STATUS_LABELS = { progress: 'Em andamento', review: 'Revisar', done: 'Concluído' };
const makeId = () => globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const dateISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

// Exemplos do cronograma começam em 10/12; ajuste este array para personalizar a trilha.
const INITIAL_TOPICS = [
  { date: '2026-12-10', subject: 'Português', title: 'Interpretação de textos', status: 'progress' },
  { date: '2026-12-10', subject: 'Direito Constitucional', title: 'Conceito, estrutura e classificação da Constituição', status: 'progress' },
  { date: '2026-12-11', subject: 'Direito Constitucional', title: 'Poder constituinte', status: 'progress' },
  { date: '2026-12-12', subject: 'Português', title: 'Coesão, coerência e tipologia textual', status: 'review' },
  { date: '2026-12-13', subject: 'Direito Administrativo', title: 'Princípios da Administração Pública', status: 'progress' },
  { date: '2026-12-14', subject: 'Português', title: 'Revisão e resolução de questões', status: 'progress' },
  { date: '2026-12-15', subject: 'Direito Constitucional', title: 'Direitos e garantias fundamentais', status: 'progress' },
  { date: '2026-12-16', subject: 'Direito Administrativo', title: 'Organização administrativa', status: 'progress' },
];
const INITIAL_CARDS = [
  { id: 'flash-1', question: 'O que significa dizer que uma Constituição é rígida?', answer: 'Que sua alteração exige um processo legislativo mais difícil do que o previsto para as leis ordinárias.', status: 'new' },
  { id: 'flash-2', question: 'Qual é a diferença entre coesão e coerência?', answer: 'Coesão liga as partes do texto por recursos linguísticos; coerência diz respeito à construção de sentido e à lógica das ideias.', status: 'new' },
  { id: 'flash-3', question: 'O que orienta o princípio da legalidade na Administração Pública?', answer: 'A Administração só pode agir conforme autorização e limites estabelecidos pela lei.', status: 'new' },
];
function initialState() {
  return { topics: INITIAL_TOPICS.map((topic) => ({ ...topic, id: makeId() })), cards: structuredClone(INITIAL_CARDS), goals: {}, timer: { mode: 'focus', remaining: 25 * 60, running: false } };
}
function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.topics)) return { ...initialState(), ...stored, cards: Array.isArray(stored.cards) ? stored.cards : structuredClone(INITIAL_CARDS), goals: stored.goals || {} };
  } catch (error) { console.warn('Não foi possível carregar os estudos salvos.', error); }
  return initialState();
}
let state = loadState();
let selectedFilter = 'all';
let activeCardIndex = 0;
let toastTimeout;
let timerInterval;
let toastElement;
const $ = (selector) => document.querySelector(selector);
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { console.warn('Não foi possível salvar neste navegador.', error); showToast('O armazenamento do navegador está indisponível.'); }
}
function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastElement.classList.remove('is-visible'), 2800);
}
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return { day: String(day).padStart(2, '0'), month: date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''), weekday: date.toLocaleDateString('pt-BR', { weekday: 'long' }) };
}
function renderProgress() {
  const total = state.topics.length;
  const completed = state.topics.filter((topic) => topic.status === 'done').length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  $('#progress-label').textContent = `${percent}% concluído`;
  $('#progress-detail').textContent = `${completed} de ${total} tópicos concluídos`;
  $('#progress-fill').style.width = `${percent}%`;
  $('#progress-bar').setAttribute('aria-valuenow', String(percent));
}
function renderSchedule() {
  const topics = state.topics.filter((topic) => topic.date >= '2026-12-10' && (selectedFilter === 'all' || topic.status === selectedFilter));
  const list = $('#schedule-list');
  if (!topics.length) { list.innerHTML = '<p class="empty-filter">Nenhum tópico neste filtro por enquanto.</p>'; return; }
  list.innerHTML = topics.map((topic) => {
    const date = formatDate(topic.date);
    return `<article class="schedule-card"><div class="schedule-date">${date.day} ${escapeHTML(date.month)}<span>${escapeHTML(date.weekday)}</span></div><div><h3 class="topic-title">${escapeHTML(topic.title)}</h3><span class="topic-subject">${escapeHTML(topic.subject)}</span></div><div class="topic-actions"><label class="sr-only" for="status-${escapeHTML(topic.id)}">Status de ${escapeHTML(topic.title)}</label><select class="status-select" id="status-${escapeHTML(topic.id)}" data-topic-status="${escapeHTML(topic.id)}">${STATUSES.map((status) => `<option value="${status}" ${topic.status === status ? 'selected' : ''}>${STATUS_LABELS[status]}</option>`).join('')}</select></div></article>`;
  }).join('');
}
function renderFlashcard() {
  const area = $('#flashcard-area');
  if (!state.cards.length) { area.innerHTML = '<p class="empty-filter">Seus cartões aparecerão aqui.</p>'; return; }
  activeCardIndex = ((activeCardIndex % state.cards.length) + state.cards.length) % state.cards.length;
  const card = state.cards[activeCardIndex];
  area.innerHTML = `<button type="button" class="flashcard" id="flashcard" aria-label="Revelar resposta do cartão"><span class="flashcard-inner"><span class="flashcard-face flashcard-front"><span class="flashcard-label">Pergunta · ${activeCardIndex + 1} de ${state.cards.length}</span><strong>${escapeHTML(card.question)}</strong><span class="flashcard-hint">Toque ou clique para revelar</span></span><span class="flashcard-face flashcard-back"><span class="flashcard-label">Resposta</span><strong>${escapeHTML(card.answer)}</strong><span class="flashcard-hint">Toque novamente para voltar</span></span></span></button><div class="flashcard-actions"><button class="button button-review" type="button" data-card-result="review">Revisar novamente</button><button class="button button-correct" type="button" data-card-result="correct">Acertei ✓</button></div>`;
}
function getTodayGoals() { return state.goals[dateISO(new Date())] || []; }
function renderGoals() {
  const today = dateISO(new Date());
  const dateLabel = new Date(`${today}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#goal-date').textContent = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1);
  const goals = getTodayGoals();
  $('#goal-list').innerHTML = goals.map((goal) => `<li class="goal-item ${goal.done ? 'is-done' : ''}"><input type="checkbox" data-goal-toggle="${escapeHTML(goal.id)}" aria-label="Marcar ${escapeHTML(goal.text)} como concluída" ${goal.done ? 'checked' : ''}><span>${escapeHTML(goal.text)}</span><button type="button" class="remove-goal" data-goal-remove="${escapeHTML(goal.id)}" aria-label="Remover meta: ${escapeHTML(goal.text)}">×</button></li>`).join('');
  $('#goals-empty').classList.toggle('is-visible', goals.length === 0);
}
function render() { renderProgress(); renderSchedule(); renderFlashcard(); renderGoals(); }
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = $('#theme-toggle');
  const dark = theme === 'dark';
  button.innerHTML = `<span aria-hidden="true">${dark ? '☀' : '☾'}</span>`;
  button.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro');
  button.title = dark ? 'Ativar modo claro' : 'Ativar modo escuro';
}
function setFilter(filter) {
  selectedFilter = filter;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderSchedule();
}
function addGoal(text) {
  const key = dateISO(new Date());
  state.goals[key] ||= [];
  state.goals[key].push({ id: makeId(), text: text.trim(), done: false });
  persist(); renderGoals();
}
function playCompletionChime() {
  // Um sinal curto e suave, sem carregar arquivos de áudio externos.
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.45);
    oscillator.connect(gain); gain.connect(context.destination);
    oscillator.start(); oscillator.stop(context.currentTime + 0.46);
    oscillator.onended = () => context.close();
  } catch { /* áudio pode estar bloqueado pelas preferências do navegador */ }
}
function paintTimer() {
  const minutes = Math.floor(state.timer.remaining / 60);
  const seconds = state.timer.remaining % 60;
  $('#timer-display').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  $('#timer-start').disabled = state.timer.running;
  $('#timer-pause').disabled = !state.timer.running;
  $('#timer-start').textContent = state.timer.mode === 'focus' ? 'Iniciar foco' : 'Iniciar pausa';
  $('#timer-caption').textContent = state.timer.running ? 'Respire fundo e mantenha seu ritmo.' : state.timer.mode === 'focus' ? 'Um ciclo tranquilo, uma tarefa por vez.' : 'Uma pausa também faz parte do progresso.';
}
function selectTimerMode(mode) {
  if (state.timer.running) return showToast('Pause o temporizador antes de trocar de modo.');
  state.timer.mode = mode;
  state.timer.remaining = (mode === 'focus' ? 25 : 5) * 60;
  document.querySelectorAll('[data-mode]').forEach((button) => {
    const active = button.dataset.mode === mode;
    button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active));
  });
  paintTimer(); persist();
}
function startTimer() {
  if (state.timer.running) return;
  state.timer.running = true; persist(); paintTimer();
  timerInterval = setInterval(() => {
    state.timer.remaining -= 1;
    if (state.timer.remaining <= 0) {
      state.timer.remaining = 0; state.timer.running = false; clearInterval(timerInterval);
      $('#timer-announcement').textContent = state.timer.mode === 'focus' ? 'Ciclo de foco concluído. Hora de fazer uma pausa.' : 'Pausa concluída. Pronto para mais um ciclo?';
      playCompletionChime(); showToast(state.timer.mode === 'focus' ? 'Ciclo concluído. Você merece uma pausa!' : 'Pausa concluída. Quando quiser, recomece.');
    }
    paintTimer(); persist();
  }, 1000);
}
function pauseTimer() { if (!state.timer.running) return; clearInterval(timerInterval); state.timer.running = false; persist(); paintTimer(); }
function resetTimer() { clearInterval(timerInterval); state.timer.running = false; state.timer.remaining = (state.timer.mode === 'focus' ? 25 : 5) * 60; persist(); paintTimer(); }

// Eventos delegados permitem re-renderizar as listas sem perder funcionalidades.
document.addEventListener('click', (event) => {
  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) setFilter(filterButton.dataset.filter);
  const modeButton = event.target.closest('[data-mode]');
  if (modeButton) selectTimerMode(modeButton.dataset.mode);
  if (event.target.closest('#timer-start')) startTimer();
  if (event.target.closest('#timer-pause')) pauseTimer();
  if (event.target.closest('#timer-reset')) resetTimer();
  if (event.target.closest('#flashcard')) $('#flashcard').classList.toggle('is-flipped');
  const cardResult = event.target.closest('[data-card-result]');
  if (cardResult) {
    const card = state.cards[activeCardIndex];
    card.status = cardResult.dataset.cardResult === 'correct' ? 'correct' : 'review';
    const message = card.status === 'correct' ? 'Boa! Cartão marcado como acertado.' : 'Cartão separado para revisar novamente.';
    activeCardIndex = (activeCardIndex + 1) % state.cards.length;
    persist(); renderFlashcard(); showToast(message);
  }
  const removeButton = event.target.closest('[data-goal-remove]');
  if (removeButton) {
    const key = dateISO(new Date()); state.goals[key] = getTodayGoals().filter((goal) => goal.id !== removeButton.dataset.goalRemove);
    persist(); renderGoals();
  }
  if (event.target.closest('#theme-toggle')) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next); localStorage.setItem(THEME_KEY, next);
  }
  if (event.target.closest('#reset-data')) {
    if (window.confirm('Restaurar os tópicos, cartões e metas de exemplo? Seus dados atuais serão substituídos.')) {
      clearInterval(timerInterval); state = initialState(); activeCardIndex = 0; persist(); render(); paintTimer(); showToast('Dados de exemplo restaurados.');
    }
  }
});
document.addEventListener('change', (event) => {
  const statusSelect = event.target.closest('[data-topic-status]');
  if (statusSelect) {
    const topic = state.topics.find((item) => item.id === statusSelect.dataset.topicStatus);
    if (topic && STATUSES.includes(statusSelect.value)) { topic.status = statusSelect.value; persist(); renderProgress(); renderSchedule(); }
  }
  const goalToggle = event.target.closest('[data-goal-toggle]');
  if (goalToggle) {
    const key = dateISO(new Date());
    const goal = getTodayGoals().find((item) => item.id === goalToggle.dataset.goalToggle);
    if (goal) { goal.done = goalToggle.checked; state.goals[key] = getTodayGoals(); persist(); renderGoals(); }
  }
});
$('#goal-form').addEventListener('submit', (event) => {
  event.preventDefault(); const input = $('#goal-input');
  if (!input.value.trim()) return;
  addGoal(input.value); input.value = ''; input.focus();
});

// Inicializa o tema salvo (ou respeita a preferência do sistema na primeira visita).
try {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(savedTheme || preferredTheme);
} catch { applyTheme('light'); }
toastElement = $('#toast');
render(); paintTimer();
