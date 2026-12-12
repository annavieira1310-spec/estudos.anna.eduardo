// Foco — funcionalidades do painel. O estado de cada estudante vive dentro do próprio perfil.
const USERS = ['Eduardo', 'Anna'];
const APP_KEY = 'foco-study-profile-v3';
const THEME_KEY = 'foco-study-theme-v1';
const LEGACY_KEY = 'foco_duo_v1';
const SCHEDULE_VERSION = '2026-12-11-monthly';
const START_DATE = '2026-12-11';
const REFERENCE_DATE = '2026-12-11';
const GRAN_URL = 'https://www.grancursosonline.com.br/aluno/espaco/meus-cursos';
const STATUS_LABELS = { progress: 'Em andamento', review: 'Revisar', done: 'Concluído' };
const $ = (selector, root = document) => root.querySelector(selector);
const makeId = () => globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const dateISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const SAMPLE_TOPICS = [
  { date: '2026-12-11', subject: 'Língua Portuguesa', title: '1 - Morfologia (Concluído)', status: 'done' },
  { date: '2026-12-11', subject: 'Língua Portuguesa', title: '2 - Morfologia II', status: 'progress' },
  { date: '2026-12-11', subject: 'Língua Inglesa', title: '1 - Compreensão e Interpretação de Texto - Reescritura, Compreensão e Interpretação de Texto', status: 'progress' },
  { date: '2026-12-12', subject: 'Língua Inglesa', title: '1 - Compreensão e Interpretação de Texto - Reescritura, Compreensão e Interpretação de Texto', status: 'progress' },
  { date: '2026-12-12', subject: 'Língua Inglesa', title: '2 - Certo ou Errado - Compreensão e Interpretação de Texto - Prova Cebraspe', status: 'progress' },
  { date: '2026-12-12', subject: 'Matemática e Raciocínio Lógico', title: '1 - Lógica Proposicional', status: 'progress' },
  { date: '2026-12-13', subject: 'Revisão', title: 'Revisão', status: 'progress' },
  { date: '2026-12-14', subject: 'Matemática e Raciocínio Lógico', title: '2 - Lógica Proposicional II', status: 'progress' },
  { date: '2026-12-14', subject: 'Atualidades', title: '1 - Conhecimentos sobre o Distrito Federal', status: 'progress' },
  { date: '2026-12-14', subject: 'Atualidades', title: '2 - Conhecimentos sobre o Distrito Federal', status: 'progress' },
  { date: '2026-12-15', subject: 'Atualidades', title: '2 - Conhecimentos sobre o Distrito Federal', status: 'progress' },
  { date: '2026-12-15', subject: 'Legislação Aplicável à Polícia Militar do DF', title: '1 - Introdução', status: 'progress' },
  { date: '2026-12-15', subject: 'Legislação Aplicável à Polícia Militar do DF', title: '2 - Autonomia', status: 'progress' },
  { date: '2026-12-15', subject: 'Noções de Direito Constitucional e de Direitos Humanos', title: '1 - Teoria da Constituição - Conceitos e Elementos das Constituições', status: 'progress' },
  { date: '2026-12-16', subject: 'Noções de Direito Constitucional e de Direitos Humanos', title: '1 - Teoria da Constituição - Conceitos e Elementos das Constituições', status: 'progress' },
  { date: '2026-12-16', subject: 'Noções de Direito Constitucional e de Direitos Humanos', title: '2 - Teoria da Constituição - Classificações (Tipologias) das Constituições', status: 'progress' },
  { date: '2026-12-16', subject: 'Noções de Direito Penal', title: '1 - Conceitos Introdutórios - Infração Penal', status: 'progress' },
  { date: '2026-12-17', subject: 'Noções de Direito Penal', title: '1 - Conceitos Introdutórios - Infração Penal', status: 'progress' },
  { date: '2026-12-17', subject: 'Noções de Direito Penal', title: '2 - Conceitos Introdutórios - Sujeitos do Crime e Objetos', status: 'progress' },
  { date: '2026-12-17', subject: 'Noções de Direito Administrativo', title: '1 - Regime Jurídico Administrativo', status: 'progress' },
  { date: '2026-12-18', subject: 'Noções de Direito Administrativo', title: '1 - Regime Jurídico Administrativo', status: 'progress' },
  { date: '2026-12-18', subject: 'Noções de Direito Administrativo', title: '2 - Princípios do Direito Administrativo', status: 'progress' },
  { date: '2026-12-18', subject: 'Noções de Direito Processual Penal', title: '1 - Disposições Preliminares do CPP: Aplicação da Lei Processual Penal no Tempo e no Espaço', status: 'progress' },
  { date: '2026-12-18', subject: 'Noções de Direito Processual Penal', title: '2 - Disposições Preliminares: Integração e interpretação da Lei Processual Penal. Sistemas', status: 'progress' },
  { date: '2026-12-19', subject: 'Noções de Direito Processual Penal', title: '2 - Disposições Preliminares: Integração e interpretação da Lei Processual Penal. Sistemas', status: 'progress' },
  { date: '2026-12-19', subject: 'Noções de Direito Penal Militar', title: '1 - O Direito Penal Militar', status: 'progress' },
  { date: '2026-12-19', subject: 'Noções de Direito Penal Militar', title: '2 - As Instituições Militares', status: 'progress' },
  { date: '2026-12-19', subject: 'Noções de Direito Processual Penal Militar', title: '1 - As Corporações Militares', status: 'progress' },
  { date: '2026-12-20', subject: 'Revisão', title: 'Revisão', status: 'progress' },
  { date: '2026-12-21', subject: 'Noções de Direito Processual Penal Militar', title: '1 - As Corporações Militares', status: 'progress' },
  { date: '2026-12-21', subject: 'Noções de Direito Processual Penal Militar', title: '2 - Justiça Militar', status: 'progress' },
  { date: '2026-12-21', subject: 'Criminologia', title: '1 - Introdução à Criminologia. Conceito, objetos, métodos e finalidades (prevenção e controle). Criminologia e Direito Penal.', status: 'progress' },
  { date: '2026-12-21', subject: 'Criminologia', title: '2 - Instituições sociais relacionadas ao combate do crime', status: 'progress' },
  { date: '2026-12-22', subject: 'Criminologia', title: '2 - Instituições sociais relacionadas ao combate do crime', status: 'progress' },
  { date: '2026-12-22', subject: 'Redação Discursiva', title: '1 - Orientações', status: 'progress' },
  { date: '2026-12-22', subject: 'Redação Discursiva', title: '2 - Esqueleto e Exemplo de Redação', status: 'progress' },
  { date: '2026-12-23', subject: 'Redação Discursiva', title: '2 - Esqueleto e Exemplo de Redação', status: 'progress' },
  { date: '2026-12-23', subject: 'Inteligência Emocional', title: '1 - Os 50 Fundamentos Emocionais do Concurseiro', status: 'progress' },
  { date: '2026-12-23', subject: 'Inteligência Emocional', title: '2 - Protagonista, Coadjuvante e Antagonista - Quem é Você?', status: 'progress' },
  { date: '2026-12-23', subject: 'Língua Portuguesa', title: '3 - Morfologia III', status: 'progress' },
  { date: '2026-12-24', subject: 'Língua Portuguesa', title: '3 - Morfologia III', status: 'progress' },
  { date: '2026-12-24', subject: 'Língua Portuguesa', title: '4 - Morfologia IV', status: 'progress' },
  { date: '2026-12-24', subject: 'Língua Inglesa', title: '3 - Compreensão e Interpretação de Texto - Prova Cebraspe - Certo ou Errado II', status: 'progress' },
  { date: '2026-12-24', subject: 'Língua Inglesa', title: '4 - Compreensão e Interpretação de Texto - Prova Cebraspe - Certo ou Errado III', status: 'progress' },
  { date: '2026-12-25', subject: 'Língua Inglesa', title: '4 - Compreensão e Interpretação de Texto - Prova Cebraspe - Certo ou Errado III', status: 'progress' },
  { date: '2026-12-25', subject: 'Matemática e Raciocínio Lógico', title: '3 - Lógica Proposicional III', status: 'progress' },
  { date: '2026-12-25', subject: 'Matemática e Raciocínio Lógico', title: '4 - Tabela Verdade', status: 'progress' },
  { date: '2026-12-26', subject: 'Matemática e Raciocínio Lógico', title: '4 - Tabela Verdade', status: 'progress' },
  { date: '2026-12-26', subject: 'Atualidades', title: '3 - História do DF', status: 'progress' },
  { date: '2026-12-26', subject: 'Atualidades', title: '4 - História do DF', status: 'progress' },
  { date: '2026-12-26', subject: 'Legislação Aplicável à Polícia Militar do DF', title: '3 - Valores Fundamentais', status: 'progress' },
  { date: '2026-12-27', subject: 'Revisão', title: 'Revisão', status: 'progress' },
  { date: '2026-12-28', subject: 'Legislação Aplicável à Polícia Militar do DF', title: '3 - Valores Fundamentais', status: 'progress' },
  { date: '2026-12-28', subject: 'Legislação Aplicável à Polícia Militar do DF', title: '4 - Objetivos Prioritários', status: 'progress' },
  { date: '2026-12-28', subject: 'Noções de Direito Constitucional e de Direitos Humanos', title: '3 - Teoria da Constituição - Classificações (Tipologias) das Constituições II', status: 'progress' },
  { date: '2026-12-28', subject: 'Noções de Direito Constitucional e de Direitos Humanos', title: '4 - Teoria da Constituição - Estrutura da Constituição', status: 'progress' },
  { date: '2026-12-29', subject: 'Noções de Direito Constitucional e de Direitos Humanos', title: '4 - Teoria da Constituição - Estrutura da Constituição', status: 'progress' },
  { date: '2026-12-29', subject: 'Noções de Direito Penal', title: '3 - Princípios do Direito Penal - Legalidade', status: 'progress' },
  { date: '2026-12-29', subject: 'Noções de Direito Penal', title: '4 - Princípios do Direito Penal II', status: 'progress' },
  { date: '2026-12-29', subject: 'Noções de Direito Administrativo', title: '3 - Princípios do Direito Administrativo II', status: 'progress' },
  { date: '2026-12-30', subject: 'Noções de Direito Administrativo', title: '3 - Princípios do Direito Administrativo II', status: 'progress' },
  { date: '2026-12-30', subject: 'Noções de Direito Administrativo', title: '4 - Princípios do Direito Administrativo III', status: 'progress' },
  { date: '2026-12-30', subject: 'Noções de Direito Processual Penal', title: '3 - Disposições Preliminares do CPP: Juiz das Garantias', status: 'progress' },
  { date: '2026-12-31', subject: 'Noções de Direito Processual Penal', title: '3 - Disposições Preliminares do CPP: Juiz das Garantias', status: 'progress' },
  { date: '2026-12-31', subject: 'Noções de Direito Processual Penal', title: '4 - Disposições Preliminares do CPP: Juiz das Garantias II', status: 'progress' },
  { date: '2026-12-31', subject: 'Noções de Direito Penal Militar', title: '3 - A Justiça Militar - Justiça Militar da União', status: 'progress' },
  { date: '2026-12-31', subject: 'Noções de Direito Penal Militar', title: '4 - Justiça Militar Estadual', status: 'progress' },
];
const SAMPLE_CARDS = [
  { question: 'O que significa dizer que uma Constituição é rígida?', answer: 'Que sua alteração exige um processo legislativo mais difícil do que o previsto para as leis ordinárias.' },
  { question: 'Qual é a diferença entre coesão e coerência?', answer: 'Coesão liga as partes do texto por recursos linguísticos; coerência diz respeito à construção de sentido e à lógica das ideias.' },
  { question: 'O que orienta o princípio da legalidade na Administração Pública?', answer: 'A Administração só pode agir conforme autorização e limites estabelecidos pela lei.' },
];
function freshProfile() { return { topics: SAMPLE_TOPICS.map((topic) => ({ ...topic, id: makeId() })), cards: SAMPLE_CARDS.map((card, index) => ({ ...card, id: `sample-${index + 1}`, status: 'new' })), goals: {}, questionRecords: [] }; }
function freshStore() { return { scheduleVersion: SCHEDULE_VERSION, profiles: { Eduardo: freshProfile(), Anna: freshProfile() }, timer: { mode: 'focus', remaining: 1500, running: false } }; }
function normalizeStore(saved) {
  const base = freshStore();
  if (saved?.scheduleVersion !== SCHEDULE_VERSION) return base;
  for (const user of USERS) {
    const source = saved?.profiles?.[user];
    if (!source) continue;
    base.profiles[user] = { ...base.profiles[user], ...source, topics: Array.isArray(source.topics) ? source.topics.filter((topic) => topic.date >= START_DATE).map((topic) => ({ ...topic, id: topic.id || makeId(), status: ['done', 'review', 'progress'].includes(topic.status) ? topic.status : 'progress' })) : base.profiles[user].topics, cards: Array.isArray(source.cards) ? source.cards : base.profiles[user].cards, goals: source.goals || {}, questionRecords: Array.isArray(source.questionRecords) ? source.questionRecords : [] };
  }
  base.timer = { ...base.timer, ...(saved?.timer || {}), running: false };
  return base;
}
function migrateLegacy() {
  const base = freshStore();
  try {
    const old = JSON.parse(localStorage.getItem(LEGACY_KEY));
    for (const user of USERS) {
      const oldProfile = old?.u?.[user];
      if (!oldProfile) continue;
      const oldDays = Array.isArray(oldProfile.days) ? oldProfile.days : [];
      const topics = oldDays.filter((day) => day.d >= START_DATE).flatMap((day) => (day.tp || []).map((topic) => ({ id: topic.id || makeId(), date: day.d, subject: day.m || 'Estudos', title: String(topic.t || 'Tópico').replace(/^Novo:\\s*/, ''), status: topic.d ? 'done' : 'progress' })));
      if (topics.length) base.profiles[user].topics = topics;
    }
  } catch { /* Instalação sem dados legados: usa os exemplos. */ }
  try { localStorage.setItem(APP_KEY, JSON.stringify(base)); } catch { /* Tentará salvar quando houver uma alteração. */ }
  return base;
}
function loadStore() {
  try { const saved = JSON.parse(localStorage.getItem(APP_KEY)); if (saved?.profiles?.Eduardo && saved?.profiles?.Anna) return normalizeStore(saved); }
  catch (error) { console.warn('Não foi possível carregar os estudos salvos.', error); }
  return migrateLegacy();
}
let store = loadStore();
let activeView = 'home';
let filters = { Eduardo: 'all', Anna: 'all' };
let activeCards = { Eduardo: 0, Anna: 0 };
let pendingCompletion = null;
let timerInterval = null;
let toastTimeout = null;
function persist() { try { localStorage.setItem(APP_KEY, JSON.stringify(store)); } catch (error) { console.warn(error); showToast('Não foi possível salvar neste navegador.'); } }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('is-visible'); clearTimeout(toastTimeout); toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 3000); }
function stateFor(user) { return store.profiles[user]; }
function dateParts(iso) { const [year, month, day] = iso.split('-').map(Number); const date = new Date(year, month - 1, day); return { day: String(day).padStart(2, '0'), month: date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''), weekday: date.toLocaleDateString('pt-BR', { weekday: 'long' }) }; }
function addDays(iso, count) { const [year, month, day] = iso.split('-').map(Number); const date = new Date(year, month - 1, day, 12); date.setDate(date.getDate() + count); return dateISO(date); }
function progressFor(user) { const topics = stateFor(user).topics.filter((topic) => topic.date >= START_DATE); const done = topics.filter((topic) => topic.status === 'done').length; return { done, total: topics.length, percent: topics.length ? Math.round(done / topics.length * 100) : 0 }; }
function renderHome() {
  const metrics = USERS.map(progressFor); const total = metrics.reduce((sum, item) => sum + item.total, 0); const done = metrics.reduce((sum, item) => sum + item.done, 0); const percent = total ? Math.round(done / total * 100) : 0;
  $('#home-progress-label').textContent = `${percent}% concluído`; $('#home-progress-detail').textContent = `${done} de ${total} tópicos concluídos entre os dois perfis`; $('#home-progress-fill').style.width = `${percent}%`; $('#home-progress-bar').setAttribute('aria-valuenow', String(percent));
  USERS.forEach((user) => { const metric = progressFor(user); $(`#${user}-overview-percent`).textContent = `${metric.percent}%`; $(`#${user}-overview-fill`).style.width = `${metric.percent}%`; $(`#${user}-overview-detail`).textContent = `${metric.done} de ${metric.total} tópicos concluídos`; });
}
function renderProfileProgress(user) { const metric = progressFor(user); $(`#${user}-progress-label`).textContent = `${metric.percent}%`; $(`#${user}-progress-detail`).textContent = `${metric.done} de ${metric.total} tópicos concluídos`; $(`#${user}-progress-fill`).style.width = `${metric.percent}%`; $(`#${user}-progress-bar`).setAttribute('aria-valuenow', String(metric.percent)); }
function renderSchedule(user) {
  const profile = stateFor(user); const topics = profile.topics.filter((topic) => topic.date >= START_DATE && (filters[user] === 'all' || topic.status === filters[user])).sort((a, b) => a.date.localeCompare(b.date)); const list = $(`#${user}-schedule-list`);
  if (!topics.length) { list.innerHTML = '<p class="empty-filter">Nenhum tópico neste filtro por enquanto.</p>'; return; }
  list.innerHTML = topics.map((topic) => { const date = dateParts(topic.date); return `<article class="schedule-card"><div class="schedule-date">${date.day} ${escapeHTML(date.month)}<span>${escapeHTML(date.weekday)}</span></div><div><h3 class="topic-title">${escapeHTML(topic.title)}</h3><span class="topic-subject">${escapeHTML(topic.subject)}</span></div><div class="topic-actions"><label class="sr-only" for="status-${user}-${escapeHTML(topic.id)}">Status de ${escapeHTML(topic.title)}</label><select class="status-select" id="status-${user}-${escapeHTML(topic.id)}" data-topic-status="${escapeHTML(topic.id)}" data-user="${user}">${Object.entries(STATUS_LABELS).map(([key, label]) => `<option value="${key}" ${topic.status === key ? 'selected' : ''}>${label}</option>`).join('')}</select><a class="gran-link" href="${GRAN_URL}" target="_blank" rel="noopener noreferrer" aria-label="Acessar aulas de ${escapeHTML(topic.subject)} no Gran Cursos em nova aba">Acessar aulas no Gran Cursos <span aria-hidden="true">↗</span></a></div></article>`; }).join('');
}
function renderFlashcard(user) {
  const profile = stateFor(user); const area = $(`#${user}-flashcard-area`); if (!profile.cards.length) { area.innerHTML = '<p class="empty-filter">Seus cartões aparecerão aqui.</p>'; return; }
  activeCards[user] = ((activeCards[user] % profile.cards.length) + profile.cards.length) % profile.cards.length; const card = profile.cards[activeCards[user]];
  area.innerHTML = `<button type="button" class="flashcard" data-flashcard="${user}" aria-label="Revelar resposta do cartão"><span class="flashcard-inner"><span class="flashcard-face flashcard-front"><span class="flashcard-label">Pergunta · ${activeCards[user] + 1} de ${profile.cards.length}</span><strong>${escapeHTML(card.question)}</strong><span class="flashcard-hint">Toque ou clique para revelar</span></span><span class="flashcard-face flashcard-back"><span class="flashcard-label">Resposta</span><strong>${escapeHTML(card.answer)}</strong><span class="flashcard-hint">Toque novamente para voltar</span></span></span></button><div class="flashcard-actions"><button class="button button-review" data-card-result="review" data-user="${user}" type="button">Revisar novamente</button><button class="button button-correct" data-card-result="correct" data-user="${user}" type="button">Acertei ✓</button></div>`;
}
function todayKey() { return dateISO(new Date()); }
function goalsFor(user) { return stateFor(user).goals[todayKey()] || []; }
function renderGoals(user) {
  const today = todayKey(); const label = new Date(`${today}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }); $(`#${user}-goal-date`).textContent = label.charAt(0).toUpperCase() + label.slice(1);
  $(`#${user}-goal-list`).innerHTML = goalsFor(user).map((goal) => `<li class="goal-item ${goal.done ? 'is-done' : ''}"><input type="checkbox" data-goal-toggle="${escapeHTML(goal.id)}" data-user="${user}" aria-label="Marcar ${escapeHTML(goal.text)} como concluída" ${goal.done ? 'checked' : ''}><span>${escapeHTML(goal.text)}</span><button type="button" class="remove-goal" data-goal-remove="${escapeHTML(goal.id)}" data-user="${user}" aria-label="Remover meta: ${escapeHTML(goal.text)}">×</button></li>`).join(''); $(`#${user}-goals-empty`).classList.toggle('is-visible', goalsFor(user).length === 0);
}
function renderProfile(user) { renderProfileProgress(user); renderSchedule(user); renderFlashcard(user); renderGoals(user); }
function setView(view) {
  activeView = ['home', ...USERS, 'questions'].includes(view) ? view : 'home';
  document.querySelectorAll('.view-panel').forEach((panel) => { panel.hidden = panel.id !== `view-${activeView}`; });
  document.querySelectorAll('.profile-tab').forEach((tab) => { const active = tab.dataset.view === activeView; tab.classList.toggle('is-active', active); tab.setAttribute('aria-selected', String(active)); });
  if (USERS.includes(activeView)) renderProfile(activeView); else if (activeView === 'questions') renderQuestionControl(); else renderHome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function applyTheme(theme) { const dark = theme === 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; const button = $('#theme-toggle'); button.textContent = dark ? '☀' : '☾'; button.setAttribute('aria-label', dark ? 'Ativar modo claro' : 'Ativar modo escuro'); button.title = button.getAttribute('aria-label'); }
function setFilter(user, filter) { if (!['all', 'progress', 'review', 'done'].includes(filter)) return; filters[user] = filter; $(`#view-${user}`).querySelectorAll('[data-filter]').forEach((button) => { const active = button.dataset.filter === filter; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); }); renderSchedule(user); }
function addGoal(user, text, key = todayKey()) { const profile = stateFor(user); profile.goals[key] ||= []; if (!profile.goals[key].some((goal) => goal.text === text)) profile.goals[key].push({ id: makeId(), text, done: false }); persist(); if (key === todayKey()) renderGoals(user); }
function paintTimer() { const mins = Math.floor(store.timer.remaining / 60); const secs = store.timer.remaining % 60; $('#timer-display').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`; $('#timer-start').disabled = store.timer.running; $('#timer-pause').disabled = !store.timer.running; $('#timer-start').textContent = store.timer.mode === 'focus' ? 'Iniciar foco' : 'Iniciar pausa'; $('#timer-caption').textContent = store.timer.running ? 'Respire fundo e mantenha seu ritmo.' : store.timer.mode === 'focus' ? 'Um ciclo tranquilo, uma tarefa por vez.' : 'Uma pausa também faz parte do progresso.'; }
function chooseMode(mode) { if (store.timer.running) { showToast('Pause o temporizador antes de trocar de modo.'); return; } store.timer.mode = mode; store.timer.remaining = (mode === 'focus' ? 25 : 5) * 60; document.querySelectorAll('[data-mode]').forEach((button) => { const active = button.dataset.mode === mode; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); }); paintTimer(); persist(); }
function startTimer() { if (store.timer.running) return; store.timer.running = true; persist(); paintTimer(); timerInterval = setInterval(() => { store.timer.remaining -= 1; if (store.timer.remaining <= 0) { store.timer.remaining = 0; store.timer.running = false; clearInterval(timerInterval); $('#timer-announcement').textContent = 'Temporizador concluído.'; try { const AudioContext = window.AudioContext || window.webkitAudioContext; if (AudioContext) { const context = new AudioContext(); const oscillator = context.createOscillator(); const gain = context.createGain(); oscillator.frequency.value = 660; gain.gain.value = .06; oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + .35); oscillator.onended = () => context.close(); } } catch { /* Áudio opcional. */ } showToast('Ciclo concluído. Faça uma pausa com tranquilidade.'); } paintTimer(); persist(); }, 1000); }
function pauseTimer() { if (!store.timer.running) return; clearInterval(timerInterval); store.timer.running = false; persist(); paintTimer(); }
function resetTimer() { clearInterval(timerInterval); store.timer.running = false; store.timer.remaining = (store.timer.mode === 'focus' ? 25 : 5) * 60; persist(); paintTimer(); }
function openCompletion(user, topic) { pendingCompletion = { user, topicId: topic.id, previousStatus: topic.status }; $('#completion-topic-label').textContent = `${topic.subject} · ${topic.title} — ${user}`; $('#completion-error').textContent = ''; const form = $('#completion-form'); form.reset(); form.elements.total.value = 0; form.elements.correct.value = 0; updateCalculatedErrors(); $('#completion-dialog').showModal(); }
function updateCalculatedErrors() { const form = $('#completion-form'); const total = Math.max(0, Number(form.elements.total.value) || 0); const correct = Math.max(0, Number(form.elements.correct.value) || 0); $('#calculated-errors').textContent = `Erros: ${Math.max(0, total - correct)} (calculado automaticamente)`; }
function saveCompletion(event) {
  event.preventDefault(); if (!pendingCompletion) return; const form = event.currentTarget; const total = Math.max(0, Number(form.elements.total.value) || 0); const correct = Math.max(0, Number(form.elements.correct.value) || 0); const notes = form.elements.errors.value.trim();
  if (correct > total) { $('#completion-error').textContent = 'A quantidade de acertos não pode superar o total de questões.'; return; }
  const { user, topicId } = pendingCompletion; const profile = stateFor(user); const topic = profile.topics.find((item) => item.id === topicId); if (!topic) return;
  topic.status = 'done'; profile.questionRecords.push({ id: makeId(), user, topicId, subject: topic.subject, topicTitle: topic.title, total, correct, incorrect: total - correct, errorNotes: notes, status: 'pending', createdAt: REFERENCE_DATE, reviewDue: addDays(REFERENCE_DATE, 7) });
  persist(); $('#completion-dialog').close(); renderProfile(user); renderHome(); $('#review-dialog').showModal(); pendingCompletion = { user, reviewDue: addDays(REFERENCE_DATE, 7) };
}
function renderQuestionControl() {
  const profileFilter = $('#question-profile-filter').value; const statusFilter = $('#question-status-filter').value; const subjectSelect = $('#question-subject-filter');
  const allRecords = USERS.flatMap((user) => stateFor(user).questionRecords.map((record) => ({ ...record, user })));
  const subjectBefore = subjectSelect.value; const subjects = [...new Set(allRecords.map((record) => record.subject))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  subjectSelect.innerHTML = '<option value="all">Todas as matérias</option>' + subjects.map((subject) => `<option value="${escapeHTML(subject)}">${escapeHTML(subject)}</option>`).join('');
  if (subjects.includes(subjectBefore)) subjectSelect.value = subjectBefore;
  const subjectFilter = subjectSelect.value;
  const records = allRecords.filter((record) => (profileFilter === 'all' || record.user === profileFilter) && (subjectFilter === 'all' || record.subject === subjectFilter) && (statusFilter === 'all' || record.status === statusFilter));
  const totals = records.reduce((sum, record) => ({ total: sum.total + record.total, correct: sum.correct + record.correct, incorrect: sum.incorrect + record.incorrect }), { total: 0, correct: 0, incorrect: 0 });
  $('#stat-total').textContent = totals.total; $('#stat-correct').textContent = totals.correct; $('#stat-incorrect').textContent = totals.incorrect; $('#stat-rate').textContent = `${totals.total ? Math.round(totals.correct / totals.total * 100) : 0}%`;
  const errorGroups = new Map();
  records.filter((record) => record.status === 'pending' && record.errorNotes).forEach((record) => record.errorNotes.split(/[,;\n]+/).map((part) => part.trim()).filter(Boolean).forEach((item) => { const key = `${record.user}|||${record.subject}|||${item}`; const group = errorGroups.get(key) || { user: record.user, subject: record.subject, item, count: 0, due: record.reviewDue }; group.count += 1; if (record.reviewDue < group.due) group.due = record.reviewDue; errorGroups.set(key, group); }));
  const ranking = [...errorGroups.values()].sort((a, b) => b.count - a.count || a.item.localeCompare(b.item, 'pt-BR'));
  $('#error-ranking').innerHTML = ranking.length ? ranking.map((item) => `<article class="ranking-item"><div><h3>${escapeHTML(item.item)}</h3><p>${escapeHTML(item.subject)} · ${item.user} · prioridade para revisão em ${escapeHTML(item.due.split('-').reverse().join('/'))}</p></div><span class="ranking-count">${item.count} ${item.count === 1 ? 'erro' : 'erros'}</span></article>`).join('') : '<p class="empty-filter">Nenhum erro pendente com estes filtros. Registre os tópicos errados ao concluir uma matéria.</p>';
  $('#question-records').innerHTML = records.length ? records.slice().reverse().map((record) => `<article class="record-item"><div><h3>${escapeHTML(record.topicTitle)} · ${escapeHTML(record.subject)}</h3><p>${record.errorNotes ? escapeHTML(record.errorNotes) : 'Nenhum tópico de erro anotado.'}</p><div class="record-meta"><span>Perfil: ${record.user}</span><span>${record.total} questões</span><span>${record.correct} acertos</span><span>${record.incorrect} erros</span><span>Revisão: ${record.status === 'reviewed' ? 'Revisado' : 'Pendente'} · ${record.reviewDue.split('-').reverse().join('/')}</span></div></div><div class="record-actions">${record.status === 'pending' ? `<button type="button" data-mark-reviewed="${escapeHTML(record.id)}" data-user="${record.user}">Marcar revisado</button>` : '<span class="tag">Revisado</span>'}</div></article>`).join('') : '<p class="empty-filter">Ainda não há registros de questões para os filtros selecionados.</p>';
}
function handleLogin(event) {
  event.preventDefault(); const user = $('#login-user').value; const password = $('#login-password').value;
  if (!globalThis.crypto?.subtle) { $('#login-error').textContent = 'Este navegador não permite validar a senha com segurança.'; return; }
  crypto.subtle.digest('SHA-256', new TextEncoder().encode(password)).then((buffer) => {
    const hash = Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('');
    // Hashes originais do acesso preservados literalmente.
    const hashes = { Anna: '162bf63d4662b38607d532bf1653bd5eadf849036b12723b673755c4eb1bd878', Eduardo: 'ca44d2f3895c7810419243bcb468e41a561cd5cbfc223a1ecec46af7d17035fa' };
    if (hash !== hashes[user]) { $('#login-error').textContent = 'Usuário ou senha incorretos.'; $('#login-password').value = ''; $('#login-password').focus(); return; }
    sessionStorage.setItem('foco_access_user', user); $('#login').hidden = true; $('#app-shell').hidden = false; renderHome(); paintTimer(); setView('home');
  }).catch(() => { $('#login-error').textContent = 'Não foi possível validar o acesso. Tente novamente.'; });
}

document.addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view]'); if (viewButton) { setView(viewButton.dataset.view); return; }
  const filter = event.target.closest('[data-filter]'); if (filter) { setFilter(filter.closest('.profile-view').id.replace('view-', ''), filter.dataset.filter); return; }
  const mode = event.target.closest('[data-mode]'); if (mode) { chooseMode(mode.dataset.mode); return; }
  if (event.target.closest('#timer-start')) startTimer(); if (event.target.closest('#timer-pause')) pauseTimer(); if (event.target.closest('#timer-reset')) resetTimer();
  const flash = event.target.closest('[data-flashcard]'); if (flash) flash.classList.toggle('is-flipped');
  const cardResult = event.target.closest('[data-card-result]'); if (cardResult) { const user = cardResult.dataset.user; const profile = stateFor(user); const card = profile.cards[activeCards[user]]; card.status = cardResult.dataset.cardResult === 'correct' ? 'correct' : 'review'; activeCards[user] = (activeCards[user] + 1) % profile.cards.length; persist(); renderFlashcard(user); showToast(card.status === 'correct' ? 'Cartão marcado como acertado.' : 'Cartão separado para revisar.'); return; }
  const remove = event.target.closest('[data-goal-remove]'); if (remove) { const user = remove.dataset.user; stateFor(user).goals[todayKey()] = goalsFor(user).filter((goal) => goal.id !== remove.dataset.goalRemove); persist(); renderGoals(user); return; }
  const markReviewed = event.target.closest('[data-mark-reviewed]'); if (markReviewed) { const record = stateFor(markReviewed.dataset.user).questionRecords.find((item) => item.id === markReviewed.dataset.markReviewed); if (record) { record.status = 'reviewed'; record.reviewedAt = todayKey(); persist(); renderQuestionControl(); } return; }
  if (event.target.closest('#theme-toggle')) { const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(theme); try { localStorage.setItem(THEME_KEY, theme); } catch { /* Preferência apenas nesta sessão. */ } return; }
  if (event.target.closest('[data-close-dialog]')) { $('#completion-dialog').close(); pendingCompletion = null; if (activeView === 'Anna' || activeView === 'Eduardo') renderProfile(activeView); return; }
  if (event.target.closest('#schedule-review')) { if (pendingCompletion?.user) addGoal(pendingCompletion.user, `Revisar por 10 minutos: ${pendingCompletion.topicId ? stateFor(pendingCompletion.user).topics.find((topic) => topic.id === pendingCompletion.topicId)?.title || 'matéria concluída' : 'matéria concluída'}`, pendingCompletion.reviewDue || addDays(REFERENCE_DATE, 7)); $('#review-dialog').close(); pendingCompletion = null; showToast('Revisão de 10 minutos agendada para a próxima semana.'); return; }
  if (event.target.closest('#logout')) { sessionStorage.removeItem('foco_access_user'); clearInterval(timerInterval); store.timer.running = false; persist(); $('#app-shell').hidden = true; $('#login').hidden = false; $('#login-password').value = ''; $('#login-error').textContent = ''; }
});
document.addEventListener('change', (event) => {
  const status = event.target.closest('[data-topic-status]');
  if (status) { const user = status.dataset.user; const topic = stateFor(user).topics.find((item) => item.id === status.dataset.topicStatus); if (!topic) return; if (status.value === 'done' && topic.status !== 'done') { openCompletion(user, topic); } else { topic.status = status.value; persist(); renderProfile(user); renderHome(); } }
  const checkbox = event.target.closest('[data-goal-toggle]'); if (checkbox) { const user = checkbox.dataset.user; const goal = goalsFor(user).find((item) => item.id === checkbox.dataset.goalToggle); if (goal) { goal.done = checkbox.checked; persist(); renderGoals(user); } }
  if (event.target.matches('#question-profile-filter,#question-status-filter,#question-subject-filter')) renderQuestionControl();
});
document.addEventListener('input', (event) => { if (event.target.matches('#completion-form [name="total"],#completion-form [name="correct"]')) updateCalculatedErrors(); });
document.addEventListener('submit', (event) => {
  if (event.target.id === 'login-form') { handleLogin(event); return; }
  if (event.target.id === 'completion-form') { saveCompletion(event); return; }
  const goalForm = event.target.closest('[data-goal-form]'); if (goalForm) { event.preventDefault(); const user = goalForm.dataset.goalForm; const input = $(`#${user}-goal-input`); if (input.value.trim()) { addGoal(user, input.value); input.value = ''; input.focus(); } }
});
$('#completion-dialog').addEventListener('cancel', () => { pendingCompletion = null; if (USERS.includes(activeView)) renderProfile(activeView); });
$('#review-dialog').addEventListener('cancel', () => { pendingCompletion = null; });
try { const storedTheme = localStorage.getItem(THEME_KEY); applyTheme(storedTheme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')); } catch { applyTheme('light'); }
const existingSession = sessionStorage.getItem('foco_access_user');
if (USERS.includes(existingSession)) { $('#login').hidden = true; $('#app-shell').hidden = false; renderHome(); paintTimer(); setView('home'); } else { $('#login').hidden = false; $('#app-shell').hidden = true; }
