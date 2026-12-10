// Foco — aplicação modular ES6. Cada perfil tem chave e estado de armazenamento próprios.
const USERS = ['Eduardo', 'Anna'];
const APP_KEY = 'foco-study-profile-v2';
const THEME_KEY = 'foco-study-theme-v1';
const LEGACY_KEY = 'foco_duo_v1';
const PREVIOUS_APP_KEY = 'foco-study-planner-v1';
const START_DATE = '2026-12-10';
const STATUSES = ['progress', 'review', 'done'];
const STATUS_LABELS = { progress: 'Em andamento', review: 'Revisar', done: 'Concluído' };
const $ = (selector, root = document) => root.querySelector(selector);
const makeId = () => globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const dateISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

// Conteúdo inicial editável: nenhuma aula de 08/12; o primeiro dia é 10/12/2026.
const SAMPLE_TOPICS = [
  { date: '2026-12-10', subject: 'Português', title: 'Interpretação de textos', status: 'progress' },
  { date: '2026-12-10', subject: 'Direito Constitucional', title: 'Conceito, estrutura e classificação da Constituição', status: 'progress' },
  { date: '2026-12-11', subject: 'Direito Constitucional', title: 'Poder constituinte', status: 'progress' },
  { date: '2026-12-12', subject: 'Português', title: 'Coesão, coerência e tipologia textual', status: 'review' },
  { date: '2026-12-13', subject: 'Direito Administrativo', title: 'Princípios da Administração Pública', status: 'progress' },
  { date: '2026-12-14', subject: 'Português', title: 'Revisão e resolução de questões', status: 'progress' },
  { date: '2026-12-15', subject: 'Direito Constitucional', title: 'Direitos e garantias fundamentais', status: 'progress' },
  { date: '2026-12-16', subject: 'Direito Administrativo', title: 'Organização administrativa', status: 'progress' },
];
const SAMPLE_CARDS = [
  { question: 'O que significa dizer que uma Constituição é rígida?', answer: 'Que sua alteração exige um processo legislativo mais difícil do que o previsto para as leis ordinárias.' },
  { question: 'Qual é a diferença entre coesão e coerência?', answer: 'Coesão liga as partes do texto por recursos linguísticos; coerência diz respeito à construção de sentido e à lógica das ideias.' },
  { question: 'O que orienta o princípio da legalidade na Administração Pública?', answer: 'A Administração só pode agir conforme autorização e limites estabelecidos pela lei.' },
];
function freshProfile() {
  return { topics: SAMPLE_TOPICS.map((topic) => ({ ...topic, id: makeId() })), cards: SAMPLE_CARDS.map((card, index) => ({ ...card, id: `sample-${index + 1}`, status: 'new' })), goals: {} };
}
function freshStore() { return { profiles: { Eduardo: freshProfile(), Anna: freshProfile() }, timer: { mode: 'focus', remaining: 1500, running: false } }; }
function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_KEY));
    if (saved?.profiles?.Eduardo && saved?.profiles?.Anna) return { ...freshStore(), ...saved, timer: { ...freshStore().timer, ...(saved.timer || {}), running: false } };
  } catch (error) { console.warn('Não foi possível ler os perfis salvos.', error); }
  return migrateLegacy();
}
function legacyProfile(oldProfile) {
  const days = Array.isArray(oldProfile?.days) ? oldProfile.days : [];
  const topics = days.filter((day) => day.d >= START_DATE).flatMap((day) => (day.tp || []).map((topic) => ({
    id: topic.id || makeId(), date: day.d, subject: day.m || 'Estudos', title: String(topic.t || 'Tópico de estudo').replace(/^Novo:\s*/, ''), status: topic.d ? 'done' : 'progress',
  })));
  return { ...freshProfile(), topics: topics.length ? topics : freshProfile().topics };
}
function migrateLegacy() {
  const store = freshStore();
  try {
    const old = JSON.parse(localStorage.getItem(LEGACY_KEY));
    for (const user of USERS) if (old?.u?.[user]) store.profiles[user] = legacyProfile(old.u[user]);
  } catch { /* A migração é opcional para instalações novas. */ }
  // O app intermediário tinha um estado único; associe-o ao usuário que entrou, sem misturá-lo nos dois perfis.
  try {
    const previous = JSON.parse(localStorage.getItem(PREVIOUS_APP_KEY));
    if (Array.isArray(previous?.topics)) {
      const target = sessionStorage.getItem('foco_access_user');
      if (USERS.includes(target)) store.profiles[target].topics = previous.topics.filter((topic) => topic.date >= START_DATE).map((topic) => ({ ...topic, id: topic.id || makeId() }));
    }
  } catch { /* Continua com dados legados ou exemplos iniciais. */ }
  try { localStorage.setItem(APP_KEY, JSON.stringify(store)); } catch { /* Será salvo na próxima alteração. */ }
  return store;
}
let store = loadStore();
let activeView = 'home';
let activeFilters = { Eduardo: 'all', Anna: 'all' };
let activeCards = { Eduardo: 0, Anna: 0 };
let timerInterval = null;
let toastTimeout = null;
const toast = () => $('#toast');
function persist() {
  try { localStorage.setItem(APP_KEY, JSON.stringify(store)); }
  catch (error) { console.warn('Não foi possível salvar neste navegador.', error); showToast('O armazenamento do navegador está indisponível.'); }
}
function showToast(message) {
  toast().textContent = message; toast().classList.add('is-visible'); clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast().classList.remove('is-visible'), 2800);
}
function stateFor(user) { return store.profiles[user]; }
function progressFor(user) {
  const topics = stateFor(user).topics.filter((topic) => topic.date >= START_DATE);
  const done = topics.filter((topic) => topic.status === 'done').length;
  return { done, total: topics.length, percent: topics.length ? Math.round(done / topics.length * 100) : 0 };
}
function renderHome() {
  const metrics = USERS.map(progressFor);
  const total = metrics.reduce((sum, item) => sum + item.total, 0);
  const done = metrics.reduce((sum, item) => sum + item.done, 0);
  const percent = total ? Math.round(done / total * 100) : 0;
  $('#home-progress-label').textContent = `${percent}% concluído`;
  $('#home-progress-detail').textContent = `${done} de ${total} tópicos concluídos entre os dois perfis`;
  $('#home-progress-fill').style.width = `${percent}%`;
  $('#home-progress-bar').setAttribute('aria-valuenow', String(percent));
  USERS.forEach((user) => {
    const metric = progressFor(user);
    $(`#${user}-overview-percent`).textContent = `${metric.percent}%`;
    $(`#${user}-overview-fill`).style.width = `${metric.percent}%`;
    $(`#${user}-overview-detail`).textContent = `${metric.done} de ${metric.total} tópicos concluídos`;
  });
}
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return { day: String(day).padStart(2, '0'), month: date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''), weekday: date.toLocaleDateString('pt-BR', { weekday: 'long' }) };
}
function renderProfileProgress(user) {
  const metric = progressFor(user);
  $(`#${user}-progress-label`).textContent = `${metric.percent}%`;
  $(`#${user}-progress-detail`).textContent = `${metric.done} de ${metric.total} tópicos concluídos`;
  $(`#${user}-progress-fill`).style.width = `${metric.percent}%`;
  $(`#${user}-progress-bar`).setAttribute('aria-valuenow', String(metric.percent));
}
function renderSchedule(user) {
  const profile = stateFor(user);
  const topics = profile.topics.filter((topic) => topic.date >= START_DATE && (activeFilters[user] === 'all' || topic.status === activeFilters[user])).sort((a, b) => a.date.localeCompare(b.date));
  const list = $(`#${user}-schedule-list`);
  if (!topics.length) { list.innerHTML = '<p class="empty-filter">Nenhum tópico neste filtro por enquanto.</p>'; return; }
  list.innerHTML = topics.map((topic) => {
    const date = formatDate(topic.date);
    return `<article class="schedule-card"><div class="schedule-date">${date.day} ${escapeHTML(date.month)}<span>${escapeHTML(date.weekday)}</span></div><div><h3 class="topic-title">${escapeHTML(topic.title)}</h3><span class="topic-subject">${escapeHTML(topic.subject)}</span></div><div class="topic-actions"><label class="sr-only" for="status-${escapeHTML(user)}-${escapeHTML(topic.id)}">Status de ${escapeHTML(topic.title)}</label><select class="status-select" id="status-${escapeHTML(user)}-${escapeHTML(topic.id)}" data-topic-status="${escapeHTML(topic.id)}" data-user="${user}">${STATUSES.map((status) => `<option value="${status}" ${topic.status === status ? 'selected' : ''}>${STATUS_LABELS[status]}</option>`).join('')}</select></div></article>`;
  }).join('');
}
function renderFlashcard(user) {
  const profile = stateFor(user); const area = $(`#${user}-flashcard-area`);
  if (!profile.cards.length) { area.innerHTML = '<p class="empty-filter">Seus cartões aparecerão aqui.</p>'; return; }
  activeCards[user] = ((activeCards[user] % profile.cards.length) + profile.cards.length) % profile.cards.length;
  const card = profile.cards[activeCards[user]];
  area.innerHTML = `<button type="button" class="flashcard" data-flashcard="${user}" aria-label="Revelar resposta do cartão"><span class="flashcard-inner"><span class="flashcard-face flashcard-front"><span class="flashcard-label">Pergunta · ${activeCards[user] + 1} de ${profile.cards.length}</span><strong>${escapeHTML(card.question)}</strong><span class="flashcard-hint">Toque ou clique para revelar</span></span><span class="flashcard-face flashcard-back"><span class="flashcard-label">Resposta</span><strong>${escapeHTML(card.answer)}</strong><span class="flashcard-hint">Toque novamente para voltar</span></span></span></button><div class="flashcard-actions"><button class="button button-review" type="button" data-card-result="review" data-user="${user}">Revisar novamente</button><button class="button button-correct" type="button" data-card-result="correct" data-user="${user}">Acertei ✓</button></div>`;
}
function todayKey() { return dateISO(new Date()); }
function goalsFor(user) { return stateFor(user).goals[todayKey()] || []; }
function renderGoals(user) {
  const profile = stateFor(user); const today = todayKey();
  const dateLabel = new Date(`${today}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  $(`#${user}-goal-date`).textContent = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1);
  $(`#${user}-goal-list`).innerHTML = goalsFor(user).map((goal) => `<li class="goal-item ${goal.done ? 'is-done' : ''}"><input type="checkbox" data-goal-toggle="${escapeHTML(goal.id)}" data-user="${user}" aria-label="Marcar ${escapeHTML(goal.text)} como concluída" ${goal.done ? 'checked' : ''}><span>${escapeHTML(goal.text)}</span><button type="button" class="remove-goal" data-goal-remove="${escapeHTML(goal.id)}" data-user="${user}" aria-label="Remover meta: ${escapeHTML(goal.text)}">×</button></li>`).join('');
  $(`#${user}-goals-empty`).classList.toggle('is-visible', goalsFor(user).length === 0);
}
function renderProfile(user) { renderProfileProgress(user); renderSchedule(user); renderFlashcard(user); renderGoals(user); }
function setView(view) {
  activeView = ['home', ...USERS].includes(view) ? view : 'home';
  document.querySelectorAll('.view-panel').forEach((panel) => { panel.hidden = panel.id !== `view-${activeView}`; });
  document.querySelectorAll('.profile-tab').forEach((tab) => {
    const active = tab.dataset.view === activeView; tab.classList.toggle('is-active', active); tab.setAttribute('aria-selected', String(active));
  });
  if (USERS.includes(activeView)) renderProfile(activeView);
  else renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function applyTheme(theme) {
  const safeTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = safeTheme;
  const button = $('#theme-toggle'); const dark = safeTheme === 'dark';
  button.innerHTML = `<span aria-hidden="true">${dark ? '☀' : '☾'}</span>`;
  button.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro'); button.title = dark ? 'Ativar modo claro' : 'Ativar modo escuro';
}
function setFilter(user, filter) {
  if (!['all', ...STATUSES].includes(filter)) return;
  activeFilters[user] = filter;
  const view = $(`#view-${user}`);
  view.querySelectorAll('[data-filter]').forEach((button) => {
    const active = button.dataset.filter === filter; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active));
  });
  renderSchedule(user);
}
function addGoal(user, text) {
  const profile = stateFor(user); profile.goals[todayKey()] ||= [];
  profile.goals[todayKey()].push({ id: makeId(), text: text.trim(), done: false }); persist(); renderGoals(user);
}
function playCompletionChime() {
  // Tom breve e discreto, gerado localmente; nenhum arquivo externo é carregado.
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext; if (!AudioContext) return;
    const context = new AudioContext(); const oscillator = context.createOscillator(); const gain = context.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = 660; gain.gain.setValueAtTime(.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.07, context.currentTime + .03); gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .42);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + .43); oscillator.onended = () => context.close();
  } catch { /* áudio pode estar bloqueado nas preferências do navegador */ }
}
function paintTimer() {
  const mins = Math.floor(store.timer.remaining / 60); const secs = store.timer.remaining % 60;
  $('#timer-display').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  $('#timer-start').disabled = store.timer.running; $('#timer-pause').disabled = !store.timer.running;
  $('#timer-start').textContent = store.timer.mode === 'focus' ? 'Iniciar foco' : 'Iniciar pausa';
  $('#timer-caption').textContent = store.timer.running ? 'Respire fundo e mantenha seu ritmo.' : store.timer.mode === 'focus' ? 'Um ciclo tranquilo, uma tarefa por vez.' : 'Uma pausa também faz parte do progresso.';
}
function chooseMode(mode) {
  if (store.timer.running) { showToast('Pause o temporizador antes de trocar de modo.'); return; }
  store.timer.mode = mode; store.timer.remaining = (mode === 'focus' ? 25 : 5) * 60;
  document.querySelectorAll('[data-mode]').forEach((button) => { const active = button.dataset.mode === mode; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); });
  paintTimer(); persist();
}
function startTimer() {
  if (store.timer.running) return;
  store.timer.running = true; persist(); paintTimer();
  timerInterval = setInterval(() => {
    store.timer.remaining -= 1;
    if (store.timer.remaining <= 0) {
      store.timer.remaining = 0; store.timer.running = false; clearInterval(timerInterval);
      $('#timer-announcement').textContent = store.timer.mode === 'focus' ? 'Ciclo de foco concluído. Hora de fazer uma pausa.' : 'Pausa concluída. Pronto para mais um ciclo?';
      playCompletionChime(); showToast(store.timer.mode === 'focus' ? 'Ciclo concluído. Você merece uma pausa!' : 'Pausa concluída. Quando quiser, recomece.');
    }
    paintTimer(); persist();
  }, 1000);
}
function pauseTimer() { if (!store.timer.running) return; clearInterval(timerInterval); store.timer.running = false; persist(); paintTimer(); }
function resetTimer() { clearInterval(timerInterval); store.timer.running = false; store.timer.remaining = (store.timer.mode === 'focus' ? 25 : 5) * 60; persist(); paintTimer(); }
function handleLogin(event) {
  event.preventDefault(); const user = $('#login-user').value; const password = $('#login-password').value;
  if (!crypto?.subtle) { $('#login-error').textContent = 'Este navegador não permite validar a senha com segurança.'; return; }
  crypto.subtle.digest('SHA-256', new TextEncoder().encode(password)).then((buffer) => {
    const hash = Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('');
    // Hashes originais preservados, sem alterações.
    const hashes = { Anna: '162bf63d4662b38607d532bf1653bd5eadf849036b12723b673755c4eb1bd878', Eduardo: 'ca44d2f3895c7810419243bcb468e41a561cd5cbfc223a1ecec46af7d17035fa' };
    if (hash !== hashes[user]) { $('#login-error').textContent = 'Usuário ou senha incorretos.'; $('#login-password').value = ''; $('#login-password').focus(); return; }
    sessionStorage.setItem('foco_access_user', user); $('#login').hidden = true; $('#app-shell').hidden = false;
    renderHome(); paintTimer(); setView('home');
  }).catch(() => { $('#login-error').textContent = 'Não foi possível validar o acesso. Tente novamente.'; });
}

document.addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view]'); if (viewButton) { setView(viewButton.dataset.view); return; }
  const filter = event.target.closest('[data-filter]'); if (filter) { setFilter(filter.closest('.profile-view').id.replace('view-', ''), filter.dataset.filter); return; }
  const mode = event.target.closest('[data-mode]'); if (mode) { chooseMode(mode.dataset.mode); return; }
  if (event.target.closest('#timer-start')) startTimer();
  if (event.target.closest('#timer-pause')) pauseTimer();
  if (event.target.closest('#timer-reset')) resetTimer();
  const flash = event.target.closest('[data-flashcard]'); if (flash) flash.classList.toggle('is-flipped');
  const result = event.target.closest('[data-card-result]');
  if (result) {
    const user = result.dataset.user; const profile = stateFor(user); const card = profile.cards[activeCards[user]];
    card.status = result.dataset.cardResult === 'correct' ? 'correct' : 'review';
    activeCards[user] = (activeCards[user] + 1) % profile.cards.length; persist(); renderFlashcard(user);
    showToast(card.status === 'correct' ? 'Boa! Cartão marcado como acertado.' : 'Cartão separado para revisar novamente.'); return;
  }
  const remove = event.target.closest('[data-goal-remove]');
  if (remove) {
    const user = remove.dataset.user; stateFor(user).goals[todayKey()] = goalsFor(user).filter((goal) => goal.id !== remove.dataset.goalRemove); persist(); renderGoals(user); return;
  }
  if (event.target.closest('#theme-toggle')) {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* preferência não persistida */ } return;
  }
  if (event.target.closest('#logout')) {
    sessionStorage.removeItem('foco_access_user'); clearInterval(timerInterval); store.timer.running = false; persist();
    $('#app-shell').hidden = true; $('#login').hidden = false; $('#login-password').value = ''; $('#login-error').textContent = '';
  }
});
document.addEventListener('change', (event) => {
  const status = event.target.closest('[data-topic-status]');
  if (status) {
    const user = status.dataset.user; const topic = stateFor(user).topics.find((item) => item.id === status.dataset.topicStatus);
    if (topic && STATUSES.includes(status.value)) { topic.status = status.value; persist(); renderProfileProgress(user); renderSchedule(user); renderHome(); }
  }
  const checkbox = event.target.closest('[data-goal-toggle]');
  if (checkbox) { const user = checkbox.dataset.user; const goal = goalsFor(user).find((item) => item.id === checkbox.dataset.goalToggle); if (goal) { goal.done = checkbox.checked; persist(); renderGoals(user); } }
});
document.addEventListener('submit', (event) => {
  if (event.target.id === 'login-form') { handleLogin(event); return; }
  const form = event.target.closest('[data-goal-form]');
  if (form) { event.preventDefault(); const user = form.dataset.goalForm; const input = $(`#${user}-goal-input`); if (input.value.trim()) { addGoal(user, input.value); input.value = ''; input.focus(); } }
});

// Carrega preferência de tema, protege a tela inicial e prepara o estado sem sobrepor painéis.
try { const storedTheme = localStorage.getItem(THEME_KEY); applyTheme(storedTheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')); } catch { applyTheme('light'); }
const existingSession = sessionStorage.getItem('foco_access_user');
if (USERS.includes(existingSession)) {
  $('#login').hidden = true; $('#app-shell').hidden = false; renderHome(); paintTimer(); setView('home');
} else {
  $('#login').hidden = false; $('#app-shell').hidden = true;
}
