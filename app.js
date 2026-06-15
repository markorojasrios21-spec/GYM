/* ============ ENTRENO — app.js ============ */
'use strict';

/* ---------- Rutina por defecto ---------- */
// Incremento sugerido al subir peso: 2,5 kg en tren superior, 5 kg en pierna.
const DAYS = ['upperA', 'lowerA', 'upperB', 'lowerB'];

const DAY_META = {
  upperA: { name: 'Upper A', type: 'upper' },
  lowerA: { name: 'Lower A', type: 'lower' },
  upperB: { name: 'Upper B', type: 'upper' },
  lowerB: { name: 'Lower B', type: 'lower' },
};

// Los ids son globales: el mismo ejercicio en dos días comparte historial.
const ROUTINE = {
  upperA: [
    { id: 'press-inclinado-mancuerna', name: 'Press inclinado con mancuerna', prio: 'red', sets: 3, min: 5, max: 8 },
    { id: 'remo-mancuerna-banco', name: 'Remo con mancuerna apoyado en banco', prio: 'red', sets: 3, min: 6, max: 10 },
    { id: 'press-hombro-mancuernas', name: 'Press de hombro con mancuernas sentado', prio: 'yellow', sets: 3, min: 6, max: 10 },
    { id: 'jalon-pecho-polea', name: 'Jalón al pecho en polea', prio: 'yellow', sets: 3, min: 8, max: 12 },
    { id: 'elevaciones-laterales', name: 'Elevaciones laterales con mancuerna', prio: 'green', sets: 3, min: 10, max: 15, ss: 'A' },
    { id: 'pushdown-triceps-cuerda', name: 'Pushdown de tríceps con cuerda', prio: 'green', sets: 3, min: 10, max: 15, ss: 'B' },
    { id: 'curl-biceps-mancuerna', name: 'Curl de bíceps con mancuerna', prio: 'green', sets: 3, min: 8, max: 12, ss: 'B' },
  ],
  lowerA: [
    { id: 'sentadilla-barra', name: 'Sentadilla con barra', prio: 'red', sets: 2, min: 5, max: 8 },
    { id: 'peso-muerto-rumano', name: 'Peso muerto rumano con barra', prio: 'red', sets: 2, min: 6, max: 10 },
    { id: 'zancadas-mancuernas', name: 'Zancadas con mancuernas', prio: 'yellow', sets: 3, min: 8, max: 12 },
    { id: 'extension-cuadriceps', name: 'Extensión de cuádriceps (máquina)', prio: 'green', sets: 3, min: 10, max: 15 },
    { id: 'abductor-maquina', name: 'Abductor (máquina)', prio: 'green', sets: 3, min: 12, max: 15, ss: 'C' },
    { id: 'gemelos-pie', name: 'Gemelos de pie', prio: 'green', sets: 3, min: 10, max: 15, ss: 'C' },
    { id: 'elevacion-piernas', name: 'Abs: Elevación de piernas tumbado', prio: 'yellow', sets: 3, min: 12, max: 15, ss: 'D' },
    { id: 'crunch-polea', name: 'Abs: Crunch en polea con cuerda', prio: 'yellow', sets: 3, min: 12, max: 15, ss: 'D' },
  ],
  upperB: [
    { id: 'press-plano-mancuerna', name: 'Press plano con mancuerna', prio: 'red', sets: 3, min: 8, max: 12 },
    { id: 'remo-polea-cuerda', name: 'Remo sentado en polea con cuerda', prio: 'red', sets: 3, min: 8, max: 12 },
    { id: 'cruce-poleas', name: 'Cruce de poleas / aperturas', prio: 'yellow', sets: 3, min: 10, max: 15 },
    { id: 'face-pull', name: 'Face pull con cuerda', prio: 'yellow', sets: 3, min: 12, max: 15, ss: 'A' },
    { id: 'elevaciones-laterales', name: 'Elevaciones laterales con mancuerna', prio: 'green', sets: 3, min: 10, max: 15, ss: 'A' },
    { id: 'curl-predicador-barra', name: 'Curl predicador con barra', prio: 'green', sets: 3, min: 8, max: 12, ss: 'B' },
    { id: 'extension-triceps-cabeza', name: 'Extensión de tríceps sobre la cabeza', prio: 'green', sets: 3, min: 10, max: 15, ss: 'B' },
  ],
  lowerB: [
    { id: 'peso-muerto-rumano', name: 'Peso muerto rumano con barra', prio: 'red', sets: 2, min: 5, max: 8 },
    { id: 'sentadilla-goblet-frontal', name: 'Sentadilla goblet o frontal con barra', prio: 'red', sets: 3, min: 8, max: 12 },
    { id: 'zancada-bulgara', name: 'Zancada búlgara con mancuerna', prio: 'yellow', sets: 3, min: 8, max: 12 },
    { id: 'extension-cuadriceps', name: 'Extensión de cuádriceps (máquina)', prio: 'green', sets: 3, min: 10, max: 15 },
    { id: 'abductor-maquina', name: 'Abductor (máquina)', prio: 'green', sets: 3, min: 12, max: 15, ss: 'C' },
    { id: 'gemelos-pie', name: 'Gemelos de pie', prio: 'green', sets: 3, min: 10, max: 15, ss: 'C' },
    { id: 'reverse-crunch', name: 'Abs: Reverse crunch', prio: 'yellow', sets: 3, min: 15, max: 15, ss: 'D' },
    { id: 'plancha', name: 'Abs: Plancha (segundos)', prio: 'yellow', sets: 3, min: 30, max: 45, time: true, ss: 'D' },
  ],
};

const SS_LABEL = { A: 'Superserie con face pull / laterales', B: 'Superserie bíceps + tríceps', C: 'Superserie abductor + gemelos', D: 'Superserie de abs' };

/* ---------- Estándares de fuerza (media mundial aprox., hombre) ----------
   Ratios de 1RM respecto al peso corporal: [principiante, novato, intermedio, avanzado, élite].
   "Media mundial" = nivel intermedio. En mancuernas el ratio es POR mancuerna. */
const STANDARDS = {
  'press-inclinado-mancuerna': [0.14, 0.25, 0.40, 0.58, 0.80],
  'press-plano-mancuerna': [0.16, 0.28, 0.44, 0.64, 0.86],
  'press-hombro-mancuernas': [0.10, 0.18, 0.30, 0.44, 0.60],
  'remo-mancuerna-banco': [0.22, 0.34, 0.50, 0.68, 0.88],
  'remo-polea-cuerda': [0.50, 0.75, 1.00, 1.30, 1.60],
  'jalon-pecho-polea': [0.50, 0.70, 0.95, 1.25, 1.55],
  'elevaciones-laterales': [0.05, 0.10, 0.18, 0.28, 0.40],
  'pushdown-triceps-cuerda': [0.25, 0.40, 0.60, 0.85, 1.10],
  'curl-biceps-mancuerna': [0.10, 0.17, 0.27, 0.40, 0.55],
  'curl-predicador-barra': [0.25, 0.40, 0.60, 0.80, 1.05],
  'extension-triceps-cabeza': [0.15, 0.25, 0.40, 0.55, 0.75],
  'cruce-poleas': [0.15, 0.25, 0.40, 0.55, 0.75],
  'face-pull': [0.25, 0.40, 0.60, 0.80, 1.05],
  'sentadilla-barra': [0.75, 1.05, 1.40, 1.85, 2.35],
  'sentadilla-goblet-frontal': [0.35, 0.55, 0.80, 1.10, 1.40],
  'peso-muerto-rumano': [0.90, 1.20, 1.55, 2.00, 2.50],
  'zancadas-mancuernas': [0.15, 0.25, 0.40, 0.60, 0.80],
  'zancada-bulgara': [0.15, 0.25, 0.40, 0.60, 0.80],
  'extension-cuadriceps': [0.50, 0.75, 1.10, 1.50, 1.90],
  'abductor-maquina': [0.50, 0.75, 1.05, 1.40, 1.80],
  'gemelos-pie': [0.50, 0.80, 1.20, 1.60, 2.00],
  'crunch-polea': [0.30, 0.45, 0.65, 0.90, 1.15],
};

const MUSCLES = {
  pecho: { name: 'Pecho', ex: ['press-inclinado-mancuerna', 'press-plano-mancuerna', 'cruce-poleas'] },
  hombros: { name: 'Hombros', ex: ['press-hombro-mancuernas', 'elevaciones-laterales'] },
  trapecio: { name: 'Trapecio / deltoide post.', ex: ['face-pull'] },
  biceps: { name: 'Bíceps', ex: ['curl-biceps-mancuerna', 'curl-predicador-barra'] },
  triceps: { name: 'Tríceps', ex: ['pushdown-triceps-cuerda', 'extension-triceps-cabeza'] },
  dorsales: { name: 'Espalda (dorsales)', ex: ['jalon-pecho-polea', 'remo-mancuerna-banco', 'remo-polea-cuerda'] },
  abs: { name: 'Abdominales', ex: ['crunch-polea'] },
  cuadriceps: { name: 'Cuádriceps', ex: ['sentadilla-barra', 'sentadilla-goblet-frontal', 'extension-cuadriceps'] },
  gluteos: { name: 'Glúteos', ex: ['zancadas-mancuernas', 'zancada-bulgara'] },
  femoral: { name: 'Femoral (isquios)', ex: ['peso-muerto-rumano'] },
  abductores: { name: 'Abductores', ex: ['abductor-maquina'] },
  gemelos: { name: 'Gemelos', ex: ['gemelos-pie'] },
};

const LEVEL_BANDS = [
  { max: 2, color: '#E5484D', label: 'Muy por debajo de la media' },
  { max: 2.75, color: '#D9A93B', label: 'Por debajo de la media' },
  { max: 3.75, color: '#4CA86C', label: 'En la media mundial' },
  { max: 4.6, color: '#2EA8BF', label: 'Por encima de la media' },
  { max: Infinity, color: '#8E5BD9', label: 'Muy por encima de la media' },
];
const NO_DATA_COLOR = '#2A2A2E';

function bandFor(level) {
  return LEVEL_BANDS.find((b) => level < b.max) || LEVEL_BANDS[LEVEL_BANDS.length - 1];
}

// Ajuste por edad: pico 23-35 años; jóvenes y veteranos puntúan contra un estándar reducido.
function ageFactor(age) {
  if (!age) return 1;
  if (age < 23) return Math.max(0.78, 0.78 + (age - 14) * 0.0275);
  if (age <= 35) return 1;
  return Math.max(0.6, 1 - (age - 35) * 0.008);
}

function currentBodyweight() {
  if (!DB.bodyweight.length) return 65;
  return [...DB.bodyweight].sort((a, b) => a.date < b.date ? -1 : 1)[DB.bodyweight.length - 1].kg;
}

// 1RM estimado (Epley) del mejor set de la última sesión del ejercicio.
function e1rmFor(exId) {
  const last = lastEntryFor(exId);
  if (!last) return null;
  let best = 0;
  last.sets.forEach((s) => {
    const w = Number(s.w) || 0;
    const r = Math.min(15, Number(s.r) || 0);
    if (w > 0 && r > 0) best = Math.max(best, w * (1 + r / 30));
  });
  return best > 0 ? best : null;
}

/* Nivel continuo 0-5: 1=principiante · 2=novato · 3=intermedio (media) · 4=avanzado · 5=élite */
function levelForExercise(exId) {
  const T = STANDARDS[exId];
  const e1rm = e1rmFor(exId);
  if (!T || !e1rm) return null;
  const r = e1rm / (currentBodyweight() * ageFactor(DB.settings.age));
  const X = [0, ...T];
  for (let i = 0; i < 5; i++) {
    if (r < X[i + 1]) return i + (r - X[i]) / (X[i + 1] - X[i]);
  }
  return 5;
}

function muscleLevel(mId) {
  const levels = MUSCLES[mId].ex.map(levelForExercise).filter((l) => l !== null);
  if (!levels.length) return null;
  return levels.reduce((a, b) => a + b, 0) / levels.length;
}

function incrementFor(day) { return DAY_META[day].type === 'lower' ? 5 : 2.5; }

/* ---------- Almacenamiento ---------- */
const STORE_KEY = 'entreno_data_v1';
const DRAFT_KEY = 'entreno_draft_v1';

const defaultData = () => ({
  sessions: [],          // { id, date:'YYYY-MM-DD', day, exercises: { exId: [{w, r}] }, notes }
  bodyweight: [],        // { date:'YYYY-MM-DD', kg }
  settings: { restBasic: 150, restIso: 75, weeklyGoal: 2, age: 19, height: 177 },
});

let DB = loadDB();

function loadDB() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    return Object.assign(defaultData(), parsed, {
      settings: Object.assign(defaultData().settings, parsed.settings || {}),
    });
  } catch (e) {
    return defaultData();
  }
}

function saveDB() { localStorage.setItem(STORE_KEY, JSON.stringify(DB)); }

/* ---------- Utilidades ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

function fmtKg(n) {
  return Number(n).toLocaleString('es-ES', { maximumFractionDigits: 2 });
}

function toast(msg, ms = 2600) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.add('hidden'), ms);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const UP_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>';
const TRASH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';

/* ---------- Historial / progresión ---------- */
// Última sesión guardada que incluya el ejercicio (con al menos una serie).
function lastEntryFor(exId) {
  for (let i = DB.sessions.length - 1; i >= 0; i--) {
    const s = DB.sessions[i];
    const sets = s.exercises && s.exercises[exId];
    if (sets && sets.length) return { date: s.date, sets };
  }
  return null;
}

// Doble progresión: si la última vez llegó al tope del rango en TODAS las series → subir peso.
function progressionFor(ex, day) {
  const last = lastEntryFor(ex.id);
  if (!last || last.sets.length < ex.sets) return null;
  const allTop = last.sets.every((s) => Number(s.r) >= ex.max);
  if (!allTop) return null;
  const maxW = Math.max(...last.sets.map((s) => Number(s.w) || 0));
  if (ex.time) return { msg: '¡Tope del rango! Sube la dificultad (lastre o más segundos).' };
  const inc = incrementFor(day);
  return { newWeight: maxW + inc, oldWeight: maxW, inc };
}

/* ---------- Estado del borrador (sesión en curso) ---------- */
let draft = loadDraft();

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (d && d.date !== todayISO()) return null; // borradores de otro día se descartan
    return d;
  } catch (e) { return null; }
}

function saveDraft() {
  if (draft) localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  else localStorage.removeItem(DRAFT_KEY);
}

/* ---------- TAB: Entreno ---------- */
function suggestedDay() {
  const last = DB.sessions[DB.sessions.length - 1];
  if (!last) return 'upperA';
  const i = DAYS.indexOf(last.day);
  return DAYS[(i + 1) % DAYS.length];
}

function renderDayPicker() {
  const sug = suggestedDay();
  const active = draft ? draft.day : null;
  $('#dayPicker').innerHTML = DAYS.map((d) => `
    <button class="day-chip ${active === d ? 'active' : ''}" data-day="${d}">
      ${DAY_META[d].name}
      <span class="day-sub">${DAY_META[d].type === 'upper' ? 'Torso' : 'Pierna'}</span>
      ${sug === d ? '<span class="suggested-badge">Hoy toca</span>' : ''}
    </button>`).join('');

  $$('#dayPicker .day-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = btn.dataset.day;
      if (draft && draft.day !== day && hasDraftData()) {
        if (!confirm('Tienes una sesión a medias de ' + DAY_META[draft.day].name + '. ¿Cambiar de día y descartarla?')) return;
      }
      draft = { day, date: todayISO(), exercises: {}, notes: '' };
      saveDraft();
      renderEntreno();
    });
  });
}

function hasDraftData() {
  return draft && Object.values(draft.exercises).some((sets) => sets.some((s) => s && (s.w !== '' || s.r !== '')));
}

function renderWorkout() {
  const area = $('#workoutArea');
  if (!draft) {
    area.innerHTML = '<div class="card start-hint">Elige el día de arriba para empezar a registrar.<br>La app te marca cuál toca.</div>';
    return;
  }

  const day = draft.day;
  let html = '';

  ROUTINE[day].forEach((ex) => {
    const last = lastEntryFor(ex.id);
    const prog = progressionFor(ex, day);
    const drawSets = draft.exercises[ex.id] || [];
    const unit = ex.time ? 's' : 'reps';

    let lastHtml = 'Primera vez — empieza por la parte baja del rango';
    if (last) {
      const setsTxt = last.sets.map((s) => `${fmtKg(s.w)}×${s.r}`).join(' · ');
      lastHtml = `Última (${fmtDate(last.date)}): <strong>${setsTxt}</strong>`;
    }

    let progHtml = '';
    if (prog) {
      progHtml = prog.msg
        ? `<div class="progression-banner">${UP_SVG}<span>${prog.msg}</span></div>`
        : `<div class="progression-banner">${UP_SVG}<span>¡Sube el peso! Prueba <strong>${fmtKg(prog.newWeight)} kg</strong> (+${fmtKg(prog.inc)} kg) y vuelve a ${ex.min} reps.</span></div>`;
    }

    let rows = '';
    for (let i = 0; i < ex.sets; i++) {
      const cur = drawSets[i] || { w: '', r: '', done: false };
      const lastSet = last && last.sets[i];
      const wPh = prog && prog.newWeight ? fmtKg(prog.newWeight) : (lastSet ? fmtKg(lastSet.w) : '0');
      const rPh = prog && prog.newWeight ? String(ex.min) : (lastSet ? String(lastSet.r) : String(ex.min));
      rows += `
        <div class="set-row ${cur.done ? 'done' : ''}" data-ex="${ex.id}" data-set="${i}">
          <span class="set-label">S${i + 1}</span>
          <input class="input w-input" type="number" inputmode="decimal" step="0.5" min="0" max="500"
            placeholder="${wPh}" value="${cur.w}" aria-label="Peso serie ${i + 1} de ${escapeHtml(ex.name)}">
          <input class="input r-input" type="number" inputmode="numeric" step="1" min="0" max="200"
            placeholder="${rPh}" value="${cur.r}" aria-label="${unit === 's' ? 'Segundos' : 'Repeticiones'} serie ${i + 1} de ${escapeHtml(ex.name)}">
          <button class="set-check ${cur.done ? 'done' : ''}" aria-label="Marcar serie ${i + 1} hecha">${CHECK_SVG}</button>
        </div>`;
    }

    html += `
      <article class="exercise-card" data-prio="${ex.prio}">
        <div class="exercise-head">
          <span class="prio-dot ${ex.prio}"></span>
          <span class="exercise-name">${escapeHtml(ex.name)}</span>
          <span class="exercise-target">${ex.sets} × ${ex.min === ex.max ? ex.min : ex.min + '-' + ex.max}${ex.time ? ' s' : ''}</span>
        </div>
        ${ex.ss ? `<div class="superset-tag">${SS_LABEL[ex.ss]}</div>` : ''}
        <p class="last-session">${lastHtml}</p>
        ${progHtml}
        <div class="col-heads"><span>Serie</span><span>kg</span><span>${unit}</span><span></span></div>
        ${rows}
      </article>`;
  });

  html += `
    <div class="card notes-card">
      <h3 class="section-title" style="margin:0 0 8px">Notas de la sesión</h3>
      <textarea class="input" id="sessionNotes" placeholder="Sensaciones, molestias, energía…">${escapeHtml(draft.notes || '')}</textarea>
    </div>
    <div class="finish-bar">
      <button class="btn primary full" id="finishBtn">
        ${CHECK_SVG} Finalizar y guardar sesión
      </button>
    </div>`;

  area.innerHTML = html;
  bindWorkoutEvents();
}

function bindWorkoutEvents() {
  $$('#workoutArea .set-row').forEach((row) => {
    const exId = row.dataset.ex;
    const idx = Number(row.dataset.set);
    const wIn = row.querySelector('.w-input');
    const rIn = row.querySelector('.r-input');
    const chk = row.querySelector('.set-check');

    const update = () => {
      if (!draft.exercises[exId]) draft.exercises[exId] = [];
      const prev = draft.exercises[exId][idx] || { done: false };
      draft.exercises[exId][idx] = { w: wIn.value, r: rIn.value, done: prev.done };
      saveDraft();
    };
    wIn.addEventListener('input', update);
    rIn.addEventListener('input', update);

    chk.addEventListener('click', () => {
      // Tocar el check sin escribir nada = repetir lo de la última vez (placeholder)
      if (wIn.value === '') wIn.value = (wIn.placeholder || '0').replace(',', '.');
      if (rIn.value === '') rIn.value = rIn.placeholder || '0';
      if (!draft.exercises[exId]) draft.exercises[exId] = [];
      const wasDone = (draft.exercises[exId][idx] || {}).done;
      draft.exercises[exId][idx] = { w: wIn.value, r: rIn.value, done: !wasDone };
      saveDraft();
      chk.classList.toggle('done', !wasDone);
      row.classList.toggle('done', !wasDone);
      if (!wasDone) {
        const ex = ROUTINE[draft.day].find((e) => e.id === exId);
        startTimer(ex.prio === 'red' ? DB.settings.restBasic : DB.settings.restIso);
        checkLiveProgression(ex);
      }
    });
  });

  const notes = $('#sessionNotes');
  if (notes) notes.addEventListener('input', () => { draft.notes = notes.value; saveDraft(); });

  const finish = $('#finishBtn');
  if (finish) finish.addEventListener('click', finishSession);
}

// Aviso inmediato si HOY ya has clavado el tope del rango en todas las series.
function checkLiveProgression(ex) {
  const sets = (draft.exercises[ex.id] || []).filter((s) => s && s.done);
  if (sets.length < ex.sets) return;
  if (sets.every((s) => Number(s.r) >= ex.max)) {
    if (ex.time) { toast('¡Tope del rango en ' + ex.name + '! Sube la dificultad.'); return; }
    const maxW = Math.max(...sets.map((s) => Number(s.w) || 0));
    toast(`¡Rango completado! Próximo día sube a ${fmtKg(maxW + incrementFor(draft.day))} kg en ${ex.name}`, 4200);
  }
}

function finishSession() {
  const exercises = {};
  let setCount = 0;
  Object.entries(draft.exercises).forEach(([exId, sets]) => {
    const clean = sets
      .filter((s) => s && s.r !== '' && Number(s.r) > 0)
      .map((s) => ({ w: Number(s.w) || 0, r: Number(s.r) }));
    if (clean.length) { exercises[exId] = clean; setCount += clean.length; }
  });

  if (!setCount) { toast('Apunta al menos una serie antes de guardar'); return; }

  DB.sessions.push({
    id: Date.now().toString(36),
    date: draft.date,
    day: draft.day,
    exercises,
    notes: (draft.notes || '').trim(),
  });
  DB.sessions.sort((a, b) => a.date < b.date ? -1 : 1);
  saveDB();

  draft = null;
  saveDraft();
  stopTimer();
  toast('Sesión guardada — ' + setCount + ' series ✓', 3000);
  renderEntreno();
  renderProgreso();
  renderFlame();
}

function renderEntreno() {
  renderDayPicker();
  renderWorkout();
}

/* ---------- TAB: Rutina ---------- */
function renderRutina() {
  $('#routineArea').innerHTML = DAYS.map((day) => `
    <div class="routine-day">
      <div class="routine-day-head">
        <span>${DAY_META[day].name}</span>
        <span class="day-count">${ROUTINE[day].length} ejercicios</span>
      </div>
      <ul class="routine-list">
        ${ROUTINE[day].map((ex) => `
          <li>
            <span class="prio-dot ${ex.prio}"></span>
            <span class="ex-name">${escapeHtml(ex.name)}</span>
            <span class="ex-sets">${ex.sets} × ${ex.min === ex.max ? ex.min : ex.min + '-' + ex.max}${ex.time ? ' s' : ''}</span>
          </li>`).join('')}
      </ul>
    </div>`).join('');
}

/* ---------- Cronómetro de descanso ---------- */
let timerEnd = 0;
let timerTotal = 0;
let timerInt = null;
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function beep() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  [0, 0.25, 0.5].forEach((off, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = i === 2 ? 1320 : 880;
    gain.gain.setValueAtTime(0.0001, now + off);
    gain.gain.exponentialRampToValueAtTime(0.35, now + off + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + off + 0.18);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now + off);
    osc.stop(now + off + 0.2);
  });
}

function vibrate() {
  if (navigator.vibrate) navigator.vibrate([250, 100, 250, 100, 400]);
}

function startTimer(seconds) {
  ensureAudio();
  timerTotal = seconds;
  timerEnd = Date.now() + seconds * 1000;
  $('#timerSheet').classList.remove('hidden', 'finished');
  clearInterval(timerInt);
  timerInt = setInterval(tickTimer, 250);
  tickTimer();
}

function tickTimer() {
  const remain = Math.max(0, Math.ceil((timerEnd - Date.now()) / 1000));
  const m = Math.floor(remain / 60);
  const s = remain % 60;
  $('#timerTime').textContent = `${m}:${String(s).padStart(2, '0')}`;
  const frac = timerTotal > 0 ? remain / timerTotal : 0;
  $('#timerRingFg').style.strokeDashoffset = String(176 * (1 - frac));
  if (remain <= 0) {
    clearInterval(timerInt);
    timerInt = null;
    $('#timerSheet').classList.add('finished');
    $('#timerTime').textContent = '¡YA!';
    beep();
    vibrate();
    setTimeout(stopTimer, 4000);
  }
}

function stopTimer() {
  clearInterval(timerInt);
  timerInt = null;
  $('#timerSheet').classList.add('hidden');
}

/* ---------- Gráficas (canvas propio) ---------- */
function drawLineChart(canvas, points, { unit = 'kg', color = '#E25C66' } = {}) {
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || canvas.parentElement.clientWidth || 320;
  if (!canvas.dataset.h) canvas.dataset.h = canvas.getAttribute('height') || '200';
  const cssH = Number(canvas.dataset.h);
  canvas.width = cssW * dpr;
  canvas.height = cssH * dpr;
  canvas.style.height = cssH + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, cssW, cssH);
  if (!points.length) return;

  const padL = 38, padR = 12, padT = 14, padB = 26;
  const W = cssW - padL - padR, H = cssH - padT - padB;

  const ys = points.map((p) => p.y);
  let yMin = Math.min(...ys), yMax = Math.max(...ys);
  if (yMin === yMax) { yMin -= 1; yMax += 1; }
  const span = yMax - yMin;
  yMin -= span * 0.12; yMax += span * 0.12;

  const X = (i) => padL + (points.length === 1 ? W / 2 : (i / (points.length - 1)) * W);
  const Y = (v) => padT + H - ((v - yMin) / (yMax - yMin)) * H;

  // Rejilla + etiquetas Y
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.fillStyle = '#9A9AA2';
  ctx.font = '10px -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.lineWidth = 1;
  for (let g = 0; g <= 3; g++) {
    const v = yMin + ((yMax - yMin) * g) / 3;
    const y = Y(v);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(cssW - padR, y); ctx.stroke();
    const dec = (yMax - yMin) < 1.5 ? 2 : 1;
    ctx.fillText(v >= 1000 ? (v / 1000).toFixed(1) + 'k' : String(Math.round(v * 10 ** dec) / 10 ** dec), padL - 6, y + 3);
  }

  // Etiquetas X (primera, media, última)
  ctx.textAlign = 'center';
  const labelIdx = points.length <= 4 ? points.map((_, i) => i) : [0, Math.floor(points.length / 2), points.length - 1];
  labelIdx.forEach((i) => ctx.fillText(points[i].label, X(i), cssH - 8));

  // Área bajo la curva
  const grad = ctx.createLinearGradient(0, padT, 0, padT + H);
  grad.addColorStop(0, 'rgba(194,51,63,0.3)');
  grad.addColorStop(1, 'rgba(194,51,63,0)');
  ctx.beginPath();
  points.forEach((p, i) => i === 0 ? ctx.moveTo(X(i), Y(p.y)) : ctx.lineTo(X(i), Y(p.y)));
  ctx.lineTo(X(points.length - 1), padT + H);
  ctx.lineTo(X(0), padT + H);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Línea
  ctx.beginPath();
  points.forEach((p, i) => i === 0 ? ctx.moveTo(X(i), Y(p.y)) : ctx.lineTo(X(i), Y(p.y)));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(194,51,63,0.55)';
  ctx.shadowBlur = 6;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Puntos
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(X(i), Y(p.y), 3.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(X(i), Y(p.y), 2, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });
}

/* ---------- TAB: Progreso ---------- */
let currentMetric = 'peso';
let calCursor = new Date();

function allExercises() {
  const map = new Map();
  DAYS.forEach((d) => ROUTINE[d].forEach((ex) => { if (!map.has(ex.id)) map.set(ex.id, ex.name.replace(/^Abs: /, '')); }));
  return [...map.entries()];
}

function renderExerciseChart() {
  const exId = $('#exerciseSelect').value;
  const canvas = $('#exerciseChart');
  const empty = $('#exerciseChartEmpty');

  const points = [];
  DB.sessions.forEach((s) => {
    const sets = s.exercises && s.exercises[exId];
    if (!sets || !sets.length) return;
    const maxW = Math.max(...sets.map((x) => Number(x.w) || 0));
    const vol = sets.reduce((acc, x) => acc + (Number(x.w) || 0) * (Number(x.r) || 0), 0);
    const reps = sets.reduce((acc, x) => acc + (Number(x.r) || 0), 0);
    // Ejercicios sin peso (abs, plancha): se grafican las reps/segundos totales
    const y = currentMetric === 'peso' ? (maxW > 0 ? maxW : reps) : (vol > 0 ? vol : reps);
    points.push({ y, label: fmtDate(s.date) });
  });

  canvas.classList.toggle('hidden', !points.length);
  empty.classList.toggle('hidden', !!points.length);
  if (points.length) drawLineChart(canvas, points);
}

function renderWeightChart() {
  const canvas = $('#weightChart');
  const empty = $('#weightChartEmpty');
  const sorted = [...DB.bodyweight].sort((a, b) => a.date < b.date ? -1 : 1);
  const points = sorted.map((b) => ({ y: b.kg, label: fmtDate(b.date) }));
  canvas.classList.toggle('hidden', !points.length);
  empty.classList.toggle('hidden', !!points.length);
  if (points.length) drawLineChart(canvas, points, { color: '#EFA2A8' });
}

function isoWeekKey(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const day = (dt.getDay() + 6) % 7; // lunes = 0
  dt.setDate(dt.getDate() - day);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

// Racha: semanas seguidas cumpliendo el objetivo semanal (la semana en curso
// suma si ya lo cumpliste y no rompe la racha mientras no acabe).
function computeStreak() {
  const goal = DB.settings.weeklyGoal || 2;
  const counts = {};
  DB.sessions.forEach((s) => {
    const k = isoWeekKey(s.date);
    counts[k] = (counts[k] || 0) + 1;
  });
  let streak = 0;
  const cursor = new Date();
  if ((counts[isoWeekKey(todayISO())] || 0) >= goal) streak++;
  cursor.setDate(cursor.getDate() - 7);
  for (;;) {
    const key = isoWeekKey(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`);
    if ((counts[key] || 0) >= goal) { streak++; cursor.setDate(cursor.getDate() - 7); }
    else break;
  }
  return streak;
}

/* ---------- Fueguito de racha (estilo TikTok) ---------- */
function flameTier(weeks) {
  if (weeks <= 0) return 0;
  if (weeks < 3) return 1;
  if (weeks < 6) return 2;
  if (weeks < 10) return 3;
  if (weeks < 20) return 4;
  return 5;
}

function renderFlame() {
  const weeks = computeStreak();
  const btn = $('#streakFlame');
  btn.className = 'streak-flame t' + flameTier(weeks);
  $('#streakCount').textContent = weeks;
}

function renderAttendance() {
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const thisWeek = isoWeekKey(todayISO());
  const monthCount = DB.sessions.filter((s) => s.date.startsWith(monthKey)).length;
  const weekCount = DB.sessions.filter((s) => isoWeekKey(s.date) === thisWeek).length;

  $('#attendanceStats').innerHTML = `
    <div class="stat"><span class="stat-value">${weekCount}<small style="font-size:13px">/${DB.settings.weeklyGoal || 2}</small></span><span class="stat-label">esta semana</span></div>
    <div class="stat"><span class="stat-value">${monthCount}</span><span class="stat-label">este mes</span></div>
    <div class="stat"><span class="stat-value">${computeStreak()}</span><span class="stat-label">racha semanas</span></div>`;

  renderCalendar();
}

function renderCalendar() {
  const y = calCursor.getFullYear();
  const m = calCursor.getMonth();
  const title = calCursor.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  $('#calTitle').textContent = title.charAt(0).toUpperCase() + title.slice(1);

  const trained = new Set(DB.sessions.map((s) => s.date));
  const first = new Date(y, m, 1);
  const startDow = (first.getDay() + 6) % 7; // lunes = 0
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = todayISO();

  let html = ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => `<span class="cal-dow">${d}</span>`).join('');
  for (let i = 0; i < startDow; i++) html += '<span class="cal-day"></span>';
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const cls = ['cal-day', 'in-month'];
    if (trained.has(iso)) cls.push('trained');
    if (iso === today) cls.push('today');
    html += `<span class="${cls.join(' ')}">${d}</span>`;
  }
  $('#calendar').innerHTML = html;
}

/* ---------- Mapa muscular ---------- */
function muscleFill(mId) {
  const lvl = muscleLevel(mId);
  return lvl === null ? NO_DATA_COLOR : bandFor(lvl).color;
}

/* ---------- Mapa muscular: imagen de fondo + overlay SVG de polígonos ----------
   La imagen real (frente + espalda lado a lado) la pones tú en ./muscle-map.png
   El overlay usa un lienzo normalizado de 1000×1000. La mitad IZQUIERDA del lienzo
   (cx≈280) cae sobre la figura FRONTAL; la mitad DERECHA (cx≈720) sobre la de ESPALDA.
   Para calibrar a tu imagen solo tocas las coordenadas de aquí abajo:
   cada zona es la mitad izquierda del músculo; la derecha se genera por espejo. */
// Calibrado midiendo la imagen "Diseño sin título (9)" recortada (lienzo 1000×952):
// figura FRONTAL centrada en x≈254, ESPALDA en x≈754; cuerpo entero (y≈50 … 905).
// Defines solo la mitad izquierda de cada músculo; la derecha se genera por espejo.
const FRONT_CX = 254;
const BACK_CX = 754;

const ZONES_FRONT = [
  { muscle: 'hombros', points: '230,184 188,178 150,196 134,250 158,298 200,292 224,250' },
  { muscle: 'pecho', points: '254,196 210,192 182,216 180,278 216,302 254,298' },
  { muscle: 'biceps', points: '158,304 112,300 80,342 90,412 132,420 156,362' },
  { muscle: 'abs', center: true, points: '188,292 320,292 336,398 320,510 188,510 172,398' },
  { muscle: 'abductores', points: '254,512 226,514 220,546 248,564 254,556' },
  { muscle: 'cuadriceps', points: '252,520 202,524 158,562 150,662 188,702 246,692 252,612' },
];

const ZONES_BACK = [
  { muscle: 'trapecio', center: true, points: '754,176 706,198 692,254 716,306 754,320 792,306 816,254 802,198' },
  { muscle: 'hombros', points: '688,186 646,180 598,206 584,258 622,300 684,286' },
  { muscle: 'triceps', points: '666,296 602,292 540,332 546,442 592,470 660,402' },
  { muscle: 'dorsales', points: '754,290 702,294 672,358 678,442 712,468 754,462' },
  { muscle: 'gluteos', points: '754,468 702,470 672,506 690,554 732,562 754,554' },
  { muscle: 'femoral', points: '754,560 702,562 668,602 660,690 696,716 746,706 754,642' },
  { muscle: 'gemelos', points: '754,720 702,722 660,762 652,852 692,904 732,896 754,822' },
];

function mirrorPoints(points, cx) {
  return points.trim().split(/\s+/).map((p) => {
    const [x, y] = p.split(',').map(Number);
    return (2 * cx - x) + ',' + y;
  }).join(' ');
}

function muscleMapHTML() {
  const poly = (muscle, points) =>
    `<polygon class="muscle-zone" data-muscle="${muscle}" points="${points}" fill="${muscleFill(muscle)}"/>`;
  let zones = '';
  ZONES_FRONT.forEach((z) => {
    zones += poly(z.muscle, z.points);
    if (!z.center) zones += poly(z.muscle, mirrorPoints(z.points, FRONT_CX));
  });
  ZONES_BACK.forEach((z) => {
    zones += poly(z.muscle, z.points);
    if (!z.center) zones += poly(z.muscle, mirrorPoints(z.points, BACK_CX));
  });
  return `
  <div class="muscle-map-wrap" id="muscleMapWrap">
    <img class="muscle-map-img" id="muscleMapImg" src="./muscle-map.png" alt="Mapa muscular anatómico: vista frontal y de espalda">
    <div class="muscle-map-ph">
      <span>Coloca tu imagen <code>muscle-map.png</code></span>
      <span>(frente + espalda, lado a lado) en la carpeta de la app</span>
    </div>
    <svg class="muscle-overlay" viewBox="0 0 1000 952" preserveAspectRatio="none" aria-label="Zonas musculares interactivas">
      ${zones}
    </svg>
  </div>`;
}

function renderBodyMap() {
  $('#bodyMaps').innerHTML = muscleMapHTML();
  const img = $('#muscleMapImg');
  if (img) img.addEventListener('error', () => $('#muscleMapWrap').classList.add('no-img'));
  $$('#bodyMaps .muscle-zone').forEach((z) => {
    z.addEventListener('click', () => {
      const mId = z.dataset.muscle;
      $$('#bodyMaps .muscle-zone').forEach((el) => el.classList.toggle('active', el.dataset.muscle === mId));
      renderMuscleDetail(mId);
    });
  });
}

function renderMuscleDetail(mId) {
  const mus = MUSCLES[mId];
  const lvl = muscleLevel(mId);
  const bw = currentBodyweight();
  const af = ageFactor(DB.settings.age);
  const panel = $('#muscleDetail');

  const overall = lvl === null
    ? '<span class="band-chip" style="background:#2A2A2E">Sin datos aún</span>'
    : `<span class="band-chip" style="background:${bandFor(lvl).color}">${bandFor(lvl).label}</span>`;

  const rows = mus.ex.map((exId) => {
    const name = allExercises().find(([id]) => id === exId);
    const exName = name ? name[1] : exId;
    const e1rm = e1rmFor(exId);
    const T = STANDARDS[exId];
    if (!e1rm || !T) return `<li><span class="md-name">${escapeHtml(exName)}</span><span class="md-data">sin datos</span></li>`;
    const media = T[2] * bw * af;
    const l = levelForExercise(exId);
    return `<li>
      <i class="md-dot" style="background:${bandFor(l).color}"></i>
      <span class="md-name">${escapeHtml(exName)}</span>
      <span class="md-data">tú <strong>${fmtKg(Math.round(e1rm))} kg</strong> · media ${fmtKg(Math.round(media))} kg</span>
    </li>`;
  }).join('');

  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="md-head"><strong>${mus.name}</strong>${overall}</div>
    <ul class="md-list">${rows}</ul>
    <p class="hint">1RM estimado de tu última sesión vs. media mundial (nivel intermedio) ajustada a ${fmtKg(bw)} kg y ${DB.settings.age} años. En mancuernas, por mancuerna.</p>`;
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderProgreso() {
  renderBodyMap();
  renderExerciseChart();
  renderWeightChart();
  renderAttendance();
}

/* ---------- Peso corporal + chequeo volumen limpio ---------- */
function weightCheckHTML() {
  const sorted = [...DB.bodyweight].sort((a, b) => a.date < b.date ? -1 : 1);
  if (sorted.length < 2) {
    return '<div class="check-box">Registra tu peso cada semana para activar el chequeo automático de volumen limpio.</div>';
  }
  const latest = sorted[sorted.length - 1];
  // Punto de referencia: el registro más cercano a hace 30 días
  const target = new Date(latest.date);
  target.setDate(target.getDate() - 30);
  const targetISO = `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`;
  let ref = sorted[0];
  for (const b of sorted) { if (b.date <= targetISO) ref = b; else break; }

  const daysDiff = Math.max(1, (new Date(latest.date) - new Date(ref.date)) / 86400000);
  if (daysDiff < 21) {
    return `<div class="check-box">Llevas ${Math.round(daysDiff)} días de registro. Con ~1 mes de datos te diré si toca ajustar calorías.</div>`;
  }
  const deltaMonth = ((latest.kg - ref.kg) / daysDiff) * 30;
  const d = fmtKg(Math.round(deltaMonth * 100) / 100);
  if (deltaMonth < 0.25) {
    return `<div class="check-box warn"><strong>Ritmo: ${deltaMonth >= 0 ? '+' : ''}${d} kg/mes.</strong> Por debajo de 0,25 kg → suma <strong>+150 kcal/día</strong>.</div>`;
  }
  if (deltaMonth > 0.5) {
    return `<div class="check-box warn"><strong>Ritmo: +${d} kg/mes.</strong> Subes más rápido de 0,5 kg → resta <strong>~150 kcal/día</strong> para mantenerlo limpio.</div>`;
  }
  return `<div class="check-box ok"><strong>Ritmo: +${d} kg/mes.</strong> Dentro de 0,25–0,5 kg → ¡volumen limpio perfecto, sigue igual!</div>`;
}

function renderBodyweight() {
  const sorted = [...DB.bodyweight].sort((a, b) => a.date < b.date ? 1 : -1);
  $('#bwList').innerHTML = sorted.slice(0, 10).map((b, i) => `
    <li>
      <span><strong>${fmtKg(b.kg)} kg</strong></span>
      <span class="bw-date">${fmtDate(b.date)}</span>
      <button class="bw-del" data-date="${b.date}" aria-label="Borrar registro de peso">${TRASH_SVG}</button>
    </li>`).join('');

  $$('#bwList .bw-del').forEach((btn) => btn.addEventListener('click', () => {
    DB.bodyweight = DB.bodyweight.filter((b) => b.date !== btn.dataset.date);
    saveDB();
    renderBodyweight();
    renderWeightChart();
  }));

  const check = weightCheckHTML();
  $('#weightCheck').innerHTML = check;
  $('#weightCheck2').innerHTML = check;
}

/* ---------- Exportar / Importar / Reset ---------- */
function exportJSON() {
  const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `entreno-backup-${todayISO()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  toast('Copia exportada ✓');
}

function importJSON(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || !Array.isArray(data.sessions) || !Array.isArray(data.bodyweight)) {
        throw new Error('formato');
      }
      if (!confirm(`Importar ${data.sessions.length} sesiones y ${data.bodyweight.length} pesos. Esto REEMPLAZA los datos actuales. ¿Seguir?`)) return;
      DB = Object.assign(defaultData(), data, {
        settings: Object.assign(defaultData().settings, data.settings || {}),
      });
      saveDB();
      renderAll();
      toast('Datos restaurados ✓');
    } catch (e) {
      toast('Archivo no válido — exporta desde la propia app');
    }
  };
  reader.readAsText(file);
}

function resetAll() {
  if (!confirm('¿Borrar TODOS los datos? Esta acción no se puede deshacer.')) return;
  if (!confirm('Última confirmación: se borra todo el historial. ¿Seguro?')) return;
  DB = defaultData();
  draft = null;
  saveDB();
  saveDraft();
  renderAll();
  toast('Datos borrados');
}

/* ---------- Navegación ---------- */
function switchTab(name) {
  $$('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === name));
  $$('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === 'panel-' + name));
  if (name === 'progreso') renderProgreso();
  if (name === 'datos' || name === 'nutricion') renderBodyweight();
  window.scrollTo({ top: 0 });
}

/* ---------- Init ---------- */
function renderAll() {
  renderEntreno();
  renderRutina();
  renderProgreso();
  renderBodyweight();
  renderFlame();
  $('#restBasic').value = DB.settings.restBasic;
  $('#restIso').value = DB.settings.restIso;
  $('#profileAge').value = DB.settings.age;
  $('#profileHeight').value = DB.settings.height;
  $('#weeklyGoal').value = DB.settings.weeklyGoal;
}

function init() {
  $('#headerDate').textContent = new Date().toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });

  // Tabs
  $$('.tab').forEach((t) => t.addEventListener('click', () => switchTab(t.dataset.tab)));

  // Progreso
  const sel = $('#exerciseSelect');
  sel.innerHTML = allExercises().map(([id, name]) => `<option value="${id}">${escapeHtml(name)}</option>`).join('');
  sel.addEventListener('change', renderExerciseChart);
  $$('.metric-btn').forEach((b) => b.addEventListener('click', () => {
    currentMetric = b.dataset.metric;
    $$('.metric-btn').forEach((x) => x.classList.toggle('active', x === b));
    renderExerciseChart();
  }));
  $('#calPrev').addEventListener('click', () => { calCursor.setMonth(calCursor.getMonth() - 1); renderCalendar(); });
  $('#calNext').addEventListener('click', () => { calCursor.setMonth(calCursor.getMonth() + 1); renderCalendar(); });

  // Datos
  $('#bwSave').addEventListener('click', () => {
    const v = Number(String($('#bwInput').value).replace(',', '.'));
    if (!v || v < 30 || v > 200) { toast('Introduce un peso válido en kg'); return; }
    DB.bodyweight = DB.bodyweight.filter((b) => b.date !== todayISO());
    DB.bodyweight.push({ date: todayISO(), kg: v });
    saveDB();
    $('#bwInput').value = '';
    renderBodyweight();
    renderWeightChart();
    toast('Peso guardado ✓');
  });

  $('#restBasic').addEventListener('change', () => {
    DB.settings.restBasic = Math.max(15, Number($('#restBasic').value) || 150);
    saveDB();
  });
  $('#restIso').addEventListener('change', () => {
    DB.settings.restIso = Math.max(15, Number($('#restIso').value) || 75);
    saveDB();
  });

  $('#profileAge').addEventListener('change', () => {
    DB.settings.age = Math.min(90, Math.max(13, Number($('#profileAge').value) || 19));
    saveDB(); renderBodyMap();
  });
  $('#profileHeight').addEventListener('change', () => {
    DB.settings.height = Math.min(220, Math.max(120, Number($('#profileHeight').value) || 177));
    saveDB();
  });
  $('#weeklyGoal').addEventListener('change', () => {
    DB.settings.weeklyGoal = Math.min(7, Math.max(1, Number($('#weeklyGoal').value) || 2));
    saveDB(); renderFlame(); renderAttendance();
  });

  $('#streakFlame').addEventListener('click', () => {
    const w = computeStreak();
    const goal = DB.settings.weeklyGoal || 2;
    toast(w > 0
      ? `Racha: ${w} semana${w === 1 ? '' : 's'} cumpliendo tus ${goal} entrenos/semana. ¡No la dejes morir!`
      : `Cumple tus ${goal} entrenos esta semana para encender la racha`, 3500);
  });

  $('#exportBtn').addEventListener('click', exportJSON);
  $('#importBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', (e) => {
    if (e.target.files[0]) importJSON(e.target.files[0]);
    e.target.value = '';
  });
  $('#resetBtn').addEventListener('click', resetAll);

  // Cronómetro
  $('#timerPlus').addEventListener('click', () => {
    timerEnd += 30000;
    timerTotal += 30;
    if (!timerInt) { $('#timerSheet').classList.remove('finished'); timerInt = setInterval(tickTimer, 250); }
    tickTimer();
  });
  $('#timerStop').addEventListener('click', stopTimer);

  // Al volver del fondo, recalcular el cronómetro (iOS congela timers)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && timerInt) tickTimer();
  });

  renderAll();

  // Service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
