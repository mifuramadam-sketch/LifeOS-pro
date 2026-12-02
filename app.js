// ================= 0. FOYDALANUVCHI PROFILI VA ALOHIDA XOTIRA =================
const ACTIVE_PROFILE_KEY = 'lifeos_active_profile';

function normalizeProfileName(raw) {
  if (!raw) return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9а-яёўқғҳ_-]+/gi, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 24);
}

function getOrCreateProfile() {
  let profile = normalizeProfileName(localStorage.getItem(ACTIVE_PROFILE_KEY));
  if (!profile) {
    const input = prompt("LifeOS Pro'ga xush kelibsiz! Yangi yoki mavjud profilingiz uchun ism kiriting:");
    profile = normalizeProfileName(input) || 'guest';
    localStorage.setItem(ACTIVE_PROFILE_KEY, profile);
  }
  return profile;
}

let CURRENT_PROFILE = getOrCreateProfile();

function userKey(baseKey) {
  return `lifeos_user_${CURRENT_PROFILE}_${baseKey}`;
}

function syncProfileHeaderUI() {
  const nameEl = document.getElementById('current-profile-name');
  if (nameEl) {
    nameEl.textContent = CURRENT_PROFILE;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  syncProfileHeaderUI();

  const switchBtn = document.getElementById('switch-profile-btn');
  if (switchBtn) {
    switchBtn.addEventListener('click', () => {
      const nextRaw = prompt(
        `Hozirgi profil: "${CURRENT_PROFILE}".\nYangi yoki boshqa profil ismini kiriting:`
      );
      const nextProfile = normalizeProfileName(nextRaw);
      if (!nextProfile) return;

      localStorage.setItem(ACTIVE_PROFILE_KEY, nextProfile);
      location.reload();
    });
  }
});

// ================= 1. KOP-TILLILIK (TRANSLATIONS) =================
const translations = {
  uz: {
    brandTitle: "✨ LifeOS Pro",
    navHabits: "🔥 Odatlar",
    navGarden: "🌳 Odat Bog'i",
    navTime: "📅 Time Table",
    navPomo: "⏱️ Pomodoro",
    navStats: "📊 Grafiklar",
    navSteps: "👟 Qadam & Kalendar",
    navJournal: "🏆 Yutuq & Kundalik",
    habitsTitle: "30 Kunlik Odatlar Matritsasi",
    addHabitBtn: "+ Odat qo'shish",
    habitPlaceholder: "Yangi odat nomini yozing...",
    gardenTitle: "🌳 Mening Odat Bog'im (Jonli Tabiat)",
    gardenDesc: "Osmon real vaqtga qarab o'zgaradi. Odatlarni bajarsangiz daraxt o'sadi!",
    timeTitle: "Kunlik Rejalar va Prioritetlar",
    optHigh: "🔴 O'ta muhim", optMed: "🟡 O'rtacha", optLow: "🟢 Oddiy",
    addPlanBtn: "+ Qo'shish", planPlaceholder: "Reja nomini kiriting...",
    pomoTitle: "⏱️ Moslashuvchan Pomodoro Taymer",
    pomoLabel: "Fokus vaqti", startBtn: "▶ Boshlash", pauseBtn: "⏸ Pauza", resetBtn: "↺ Qayta",
    soundTitle: "🎧 Fokus Tovushlari (Ambient)", soundDesc: "Tabiiy fon tovushlari:",
    sndRain: "🌧️ Yomg'ir tomchilari", sndOcean: "🌊 Okean to'lqini", sndWind: "🔥 Kamin va shamol",
    pomoDoneText: "Tugallangan sessiyalar:",
    barTitle: "📊 Odatlar bo'yicha bajarilish", lineTitle: "📈 30 kunlik o'sish dinamikasi",
    stepsTitle: "👟 Kunlik Qadamlar", stepsLabel: "qadam", addStepBtn: "+ Qo'shish", stepPlaceholder: "Qadam qo'shish...",
    calTitle: "🗓️ Kalendar", todayLabel: "Bugun",
    journalTitle: "📔 Kechki Sarhisob & Kayfiyat", saveJournalBtn: "💾 Saqlash", journalPlaceholder: "Bugun nimani o'rgandingiz?...",
    badgeTitle: "🏆 Yutuqlar va Nishonlar", backupTitle: "💾 Ma'lumotlarni Zaxiralash",
    exportBtn: "⬇️ Export", importBtn: "⬆️ Import",
    streakWarning: "Faol seriya", voiceBtn: "🔊 Ovoz",
    daysDone: "bajarildi", deleteBtn: "O'chirish", doneBtn: "Bajarish", finishedBtn: "✓ Bajarildi"
  },
  en: {
    brandTitle: "✨ LifeOS Pro",
    navHabits: "🔥 Habits",
    navGarden: "🌳 Habit Garden",
    navTime: "📅 Time Table",
    navPomo: "⏱️ Pomodoro",
    navStats: "📊 Statistics",
    navSteps: "👟 Steps & Calendar",
    navJournal: "🏆 Journal & Badges",
    habitsTitle: "30-Day Habit Matrix",
    addHabitBtn: "+ Add Habit",
    habitPlaceholder: "Enter new habit name...",
    gardenTitle: "🌳 My Habit Garden (Live Nature)",
    gardenDesc: "The sky adapts to real time. Complete habits to grow trees!",
    timeTitle: "Daily Plans & Priorities",
    optHigh: "🔴 High", optMed: "🟡 Medium", optLow: "🟢 Low",
    addPlanBtn: "+ Add Plan", planPlaceholder: "Enter plan name...",
    pomoTitle: "⏱️ Flexible Pomodoro Timer",
    pomoLabel: "Focus time", startBtn: "▶ Start", pauseBtn: "⏸ Pause", resetBtn: "↺ Reset",
    soundTitle: "🎧 Focus Sounds (Ambient)", soundDesc: "Natural background sounds:",
    sndRain: "🌧️ Rain drops", sndOcean: "🌊 Ocean waves", sndWind: "🔥 Fireplace & wind",
    pomoDoneText: "Completed sessions:",
    barTitle: "📊 Habit Progress (Bar Chart)", lineTitle: "📈 30-Day Growth Dynamics",
    stepsTitle: "👟 Daily Steps", stepsLabel: "steps", addStepBtn: "+ Add Steps", stepPlaceholder: "Add steps...",
    calTitle: "🗓️ Calendar", todayLabel: "Today",
    journalTitle: "📔 Evening Review & Mood", saveJournalBtn: "💾 Save", journalPlaceholder: "What did you learn today?...",
    badgeTitle: "🏆 Achievements & Badges", backupTitle: "💾 Data Backup",
    exportBtn: "⬇️ Export", importBtn: "⬆️ Import",
    streakWarning: "Active streak", voiceBtn: "🔊 Voice",
    daysDone: "completed", deleteBtn: "Delete", doneBtn: "Done", finishedBtn: "✓ Completed"
  },
  ru: {
    brandTitle: "✨ LifeOS Pro",
    navHabits: "🔥 Привычки",
    navGarden: "🌳 Сад Привычек",
    navTime: "📅 Расписание",
    navPomo: "⏱️ Помодоро",
    navStats: "📊 Статистика",
    navSteps: "👟 Шаги и Календарь",
    navJournal: "🏆 Достижения и Дневник",
    habitsTitle: "Матрица Привычек на 30 Дней",
    addHabitBtn: "+ Добавить привычку",
    habitPlaceholder: "Введите название привычки...",
    gardenTitle: "🌳 Мой Сад Привычек (Живая Природа)",
    gardenDesc: "Небо меняется в реальном времени. Выполняйте привычки, чтобы вырастить деревья!",
    timeTitle: "Дневные Планы и Приоритеты",
    optHigh: "🔴 Высокий", optMed: "🟡 Средний", optLow: "🟢 Низкий",
    addPlanBtn: "+ Добавить", planPlaceholder: "Введите название плана...",
    pomoTitle: "⏱️ Гибкий Таймер Помодоро",
    pomoLabel: "Время фокуса", startBtn: "▶ Старт", pauseBtn: "⏸ Пауза", resetBtn: "↺ Сброс",
    soundTitle: "🎧 Звуки для Фокуса (Ambient)", soundDesc: "Естественные фоновые звуки:",
    sndRain: "🌧️ Капли дождя", sndOcean: "🌊 Океанские волны", sndWind: "🔥 Камин и ветер",
    pomoDoneText: "Завершенные сессии:",
    barTitle: "📊 Прогресс привычек", lineTitle: "📈 Динамика за 30 дней",
    stepsTitle: "👟 Ежедневные Шаги", stepsLabel: "шагов", addStepBtn: "+ Добавить", stepPlaceholder: "Добавить шаги...",
    calTitle: "🗓️ Календарь", todayLabel: "Сегодня",
    journalTitle: "📔 Вечерний Итог и Настроение", saveJournalBtn: "💾 Сохранить", journalPlaceholder: "Что вы узнали сегодня?...",
    badgeTitle: "🏆 Достижения и Значки", backupTitle: "💾 Резервная копия",
    exportBtn: "⬇️ Экспорт", importBtn: "⬆️ Импорт",
    streakWarning: "Активная серия", voiceBtn: "🔊 Голос",
    daysDone: "выполнено", deleteBtn: "Удалить", doneBtn: "Готово", finishedBtn: "✓ Выполнено"
  }
};

let currentLang = localStorage.getItem('lifeOsLang') || 'uz';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lifeOsLang', lang);
  const t = translations[lang];

  document.getElementById('ui-brand-title').textContent = t.brandTitle;
  document.getElementById('nav-habits').textContent = t.navHabits;
  document.getElementById('nav-garden').textContent = t.navGarden;
  document.getElementById('nav-timetable').textContent = t.navTime;
  document.getElementById('nav-pomo').textContent = t.navPomo;
  document.getElementById('nav-stats').textContent = t.navStats;
  document.getElementById('nav-steps').textContent = t.navSteps;
  document.getElementById('nav-journal').textContent = t.navJournal;

  document.getElementById('h-habits-title').textContent = t.habitsTitle;
  document.getElementById('h-add-habit').textContent = t.addHabitBtn;
  document.getElementById('habit-input').placeholder = t.habitPlaceholder;

  document.getElementById('h-garden-title').textContent = t.gardenTitle;
  document.getElementById('h-garden-desc').textContent = t.gardenDesc;

  document.getElementById('h-time-title').textContent = t.timeTitle;
  document.getElementById('opt-high').textContent = t.optHigh;
  document.getElementById('opt-med').textContent = t.optMed;
  document.getElementById('opt-low').textContent = t.optLow;
  document.getElementById('h-add-plan').textContent = t.addPlanBtn;
  document.getElementById('plan-input').placeholder = t.planPlaceholder;

  document.getElementById('h-pomo-title').textContent = t.pomoTitle;
  document.getElementById('timer-label').textContent = t.pomoLabel;
  document.getElementById('timer-toggle').textContent = pomoTimer ? t.pauseBtn : t.startBtn;
  document.getElementById('timer-reset').textContent = t.resetBtn;

  document.getElementById('h-sound-title').textContent = t.soundTitle;
  document.getElementById('h-sound-desc').textContent = t.soundDesc;
  document.getElementById('snd-rain').textContent = t.sndRain;
  document.getElementById('snd-ocean').textContent = t.sndOcean;
  document.getElementById('snd-wind').textContent = t.sndWind;
  document.getElementById('h-pomo-done').textContent = t.pomoDoneText;

  document.getElementById('h-bar-title').textContent = t.barTitle;
  document.getElementById('h-line-title').textContent = t.lineTitle;

  document.getElementById('h-steps-title').textContent = t.stepsTitle;
  document.getElementById('h-steps-label').textContent = t.stepsLabel;
  document.getElementById('h-add-step').textContent = t.addStepBtn;
  document.getElementById('step-input').placeholder = t.stepPlaceholder;

  document.getElementById('calendar-month-title').textContent = t.calTitle;
  document.getElementById('selected-date-label').textContent = t.todayLabel;

  document.getElementById('h-journal-title').textContent = t.journalTitle;
  document.getElementById('journal-text').placeholder = t.journalPlaceholder;
  document.getElementById('h-save-journal').textContent = t.saveJournalBtn;

  document.getElementById('h-badge-title').textContent = t.badgeTitle;
  document.getElementById('h-backup-title').textContent = t.backupTitle;
  document.getElementById('export-btn').textContent = t.exportBtn;
  document.getElementById('h-import-label').innerHTML = `⬆️ ${t.importBtn} <input type="file" id="import-input" accept=".json" style="display: none;">`;

  document.getElementById('streak-warning').textContent = t.streakWarning;
  document.getElementById('voice-test-btn').textContent = t.voiceBtn;

  renderHabits();
  renderPlans();
  renderGarden();
  renderBadges();
}

document.getElementById('lang-select').value = currentLang;
document.getElementById('lang-select').addEventListener('change', (e) => {
  setLanguage(e.target.value);
});

// ================= 2. SAHIFALARNI ALMASHTIRISH =================
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPages = document.querySelectorAll('.tab-page');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabPages.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const targetId = btn.dataset.target;
    document.getElementById(targetId).classList.add('active');
    if (targetId === 'page-stats') renderCharts();
    if (targetId === 'page-garden') renderGarden();
    if (targetId === 'page-journal') renderBadges();
  });
});

// ================= 3. SOAT VA KRISTAL SERIYASI =================
function updateClock() {
  const now = new Date();
  document.getElementById('live-clock').textContent = now.toTimeString().split(' ')[0];
  document.getElementById('live-date').textContent = now.toLocaleDateString(currentLang === 'en' ? 'en-US' : currentLang === 'ru' ? 'ru-RU' : 'uz-UZ', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  checkAlarms(now);
}
setInterval(updateClock, 1000);
updateClock();

let streakData = JSON.parse(localStorage.getItem(userKey('crystalStreak'))) || { count: 1, lastVisit: Date.now() };
function initCrystalStreak() {
  const now = Date.now();
  if (now - streakData.lastVisit > 4 * 24 * 60 * 60 * 1000) {
    streakData.count = 1;
  } else if (new Date(now).toDateString() !== new Date(streakData.lastVisit).toDateString()) {
    streakData.count += 1;
  }
  streakData.lastVisit = now;
  localStorage.setItem(userKey('crystalStreak'), JSON.stringify(streakData));
  document.getElementById('streak-count').textContent = `${streakData.count} ${currentLang === 'en' ? 'days' : currentLang === 'ru' ? 'дней' : 'kun'}`;
}
initCrystalStreak();

// ================= 4. OVOZLI ESLATMALAR =================
function speakMessage(text) {
  if ('speechSynthesis' in window) {
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = currentLang === 'en' ? 'en-US' : currentLang === 'ru' ? 'ru-RU' : 'uz-UZ';
    window.speechSynthesis.speak(msg);
  }
}
document.getElementById('voice-test-btn').addEventListener('click', () => {
  speakMessage(currentLang === 'en' ? "Voice alert is active!" : currentLang === 'ru' ? "Голосовое оповещение активно!" : "Ovozli eslatma faol!");
});

let triggeredAlarms = new Set();
function checkAlarms(now) {
  const currentHM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  if (now.getSeconds() === 0) {
    dailyPlans.forEach(plan => {
      if (!plan.done && plan.time === currentHM && !triggeredAlarms.has(plan.id)) {
        triggeredAlarms.add(plan.id);
        speakMessage(plan.title);
        alert(`⏰ Vremya: ${plan.title}`);
      }
    });
  }
}

// ================= 5. ODATLAR & HEATMAP =================
const colors = ['#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316'];
let habits = JSON.parse(localStorage.getItem(userKey('lifeOsHabits'))) || [];

function saveHabits() {
  localStorage.setItem(userKey('lifeOsHabits'), JSON.stringify(habits));
  renderHabits();
}

document.getElementById('habit-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('habit-input');
  const name = input.value.trim();
  if (!name) return;
  habits.push({ id: Date.now(), name, color: colors[habits.length % colors.length], days: Array(30).fill(false) });
  input.value = '';
  saveHabits();
});

function renderHabits() {
  const container = document.getElementById('heatmap-container');
  container.innerHTML = '';
  let total = 0, done = 0;
  const t = translations[currentLang];

  habits.forEach((h, hIdx) => {
    const box = document.createElement('div');
    box.className = 'habit-box';
    box.style.borderLeft = `6px solid ${h.color}`;
    const doneDays = h.days.filter(Boolean).length;

    box.innerHTML = `
      <div class="habit-top">
        <strong>${h.name} <span style="color:${h.color}; font-size:0.85rem;">(${doneDays}/30 ${t.daysDone})</span></strong>
        <button class="mini-btn btn-del">${t.deleteBtn}</button>
      </div>
    `;
    box.querySelector('.btn-del').addEventListener('click', () => { habits.splice(hIdx, 1); saveHabits(); });

    const grid = document.createElement('div');
    grid.className = 'heatmap-grid';
    h.days.forEach((isDone, dIdx) => {
      total++;
      if (isDone) done++;
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.title = `${dIdx + 1}`;
      if (isDone) cell.style.background = h.color;
      cell.addEventListener('click', () => { habits[hIdx].days[dIdx] = !habits[hIdx].days[dIdx]; saveHabits(); });
      grid.appendChild(cell);
    });

    box.appendChild(grid);
    container.appendChild(box);
  });

  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  document.getElementById('progress-fill').style.width = `${pct}%`;
  document.getElementById('habit-percent').textContent = `${pct}% ${t.daysDone}`;
}

// ================= 6. ODAT BOG'I =================
function renderGarden() {
  const gardenGrid = document.getElementById('garden-grid');
  if (!gardenGrid) return;
  gardenGrid.innerHTML = '';

  const hour = new Date().getHours();
  let skyClass = 'sky-day', skyElements = `<div class="sun"></div><div class="cloud"></div>`;
  if (hour >= 17 && hour < 20) { skyClass = 'sky-evening'; skyElements = `<div class="sun" style="top:55px;"></div><div class="cloud"></div>`; }
  else if (hour >= 20 || hour < 6) { skyClass = 'sky-night'; skyElements = `<div class="moon"></div><div class="stars">✦  ✧  ✦</div>`; }

  habits.forEach(habit => {
    const doneDays = habit.days.filter(Boolean).length;
    const plant = getPlantSVG(doneDays);
    const pct = Math.round((doneDays / 30) * 100);
    const rainHTML = doneDays === 0 ? `<div class="rain-drops">💧 💧 💧</div>` : '';

    const card = document.createElement('div');
    card.className = 'nature-card';
    card.innerHTML = `
      <div class="sky-scene ${skyClass}">
        ${skyElements} ${rainHTML}
        <div class="plant-stage">${plant.svg}</div>
        <div class="grass-layer"></div><div class="soil-layer"></div>
      </div>
      <div class="nature-info">
        <h4>${habit.name}</h4>
        <span class="stage-badge">${plant.stageName}</span>
        <div style="font-size: 0.85rem; color: #64748b; margin-bottom: 6px;">${doneDays} / 30 (${pct}%)</div>
        <div class="growth-bar-bg"><div class="growth-bar-fill" style="width: ${pct}%"></div></div>
      </div>
    `;
    gardenGrid.appendChild(card);
  });
}

function getPlantSVG(daysCount) {
  if (daysCount <= 2) return { stageName: "🌱 Kurtak", svg: `<svg width="60" height="50" viewBox="0 0 60 50"><path d="M30 48 Q30 32 24 26" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="24" rx="7" ry="4" transform="rotate(-25 22 24)" fill="#4ade80"/></svg>` };
  if (daysCount <= 7) return { stageName: "🌿 Nihol", svg: `<svg width="80" height="80" viewBox="0 0 80 80"><path d="M40 78 L40 35" stroke="#15803d" stroke-width="5" stroke-linecap="round"/><ellipse cx="26" cy="42" rx="14" ry="7" transform="rotate(-25 26 42)" fill="#22c55e"/><ellipse cx="54" cy="34" rx="14" ry="7" transform="rotate(25 54 34)" fill="#4ade80"/></svg>` };
  if (daysCount <= 14) return { stageName: "🪴 Daraxtcha", svg: `<svg width="110" height="115" viewBox="0 0 110 115"><rect x="50" y="65" width="10" height="48" rx="4" fill="#78350f"/><circle cx="55" cy="52" r="28" fill="#16a34a"/></svg>` };
  if (daysCount <= 22) return { stageName: "🌳 Daraxt", svg: `<svg width="140" height="145" viewBox="0 0 140 145"><path d="M62 142 L64 80 L76 80 L78 142 Z" fill="#78350f"/><circle cx="70" cy="55" r="38" fill="#15803d"/></svg>` };
  return { stageName: "🏆 Mevali Daraxt", svg: `<svg width="165" height="165" viewBox="0 0 165 165"><path d="M72 162 L75 88 L90 88 L93 162 Z" fill="#5c280b"/><circle cx="82" cy="60" r="46" fill="#15803d"/><circle cx="55" cy="68" r="5" fill="#ef4444"/><circle cx="105" cy="65" r="5" fill="#ef4444"/></svg>` };
}

// ================= 7. TIME TABLE =================
let dailyPlans = JSON.parse(localStorage.getItem(userKey('lifeOsPlans'))) || [];

function savePlans() {
  dailyPlans.sort((a, b) => a.time.localeCompare(b.time));
  localStorage.setItem(userKey('lifeOsPlans'), JSON.stringify(dailyPlans));
  renderPlans();
}

document.getElementById('plan-form').addEventListener('submit', e => {
  e.preventDefault();
  const time = document.getElementById('plan-time').value;
  const priority = document.getElementById('plan-priority').value;
  const title = document.getElementById('plan-input').value.trim();
  if (!title) return;
  dailyPlans.push({ id: Date.now(), time, priority, title, done: false });
  document.getElementById('plan-input').value = '';
  savePlans();
});

function renderPlans() {
  const planList = document.getElementById('plan-list');
  planList.innerHTML = '';
  let doneCount = 0;
  const t = translations[currentLang];

  dailyPlans.forEach((p, idx) => {
    if (p.done) doneCount++;
    const li = document.createElement('li');
    li.className = `plan-row prio-${p.priority} ${p.done ? 'done' : ''}`;
    li.innerHTML = `
      <div><span class="time-tag">${p.time}</span><strong>${p.title}</strong></div>
      <div>
        <button class="mini-btn btn-done">${p.done ? t.finishedBtn : t.doneBtn}</button>
        <button class="mini-btn btn-del">${t.deleteBtn}</button>
      </div>
    `;
    li.querySelector('.btn-done').addEventListener('click', () => { dailyPlans[idx].done = !dailyPlans[idx].done; savePlans(); });
    li.querySelector('.btn-del').addEventListener('click', () => { dailyPlans.splice(idx, 1); savePlans(); });
    planList.appendChild(li);
  });
  document.getElementById('plan-badge').textContent = `${doneCount} / ${dailyPlans.length} ${t.daysDone}`;
}

// ================= 8. POMODORO & AMBIENT =================
const ring = document.getElementById('timer-ring');
const circ = 2 * Math.PI * 90;
ring.style.strokeDasharray = `${circ} ${circ}`;

let pomoTotal = 25 * 60, pomoLeft = pomoTotal, pomoTimer = null;
let pomoCompleted = parseInt(localStorage.getItem(userKey('lifeOsPomoCount')), 10) || 0;
document.getElementById('pomo-completed-count').textContent = `${pomoCompleted}`;

function setPomoMinutes(mins) {
  clearInterval(pomoTimer);
  pomoTimer = null;
  pomoTotal = mins * 60;
  pomoLeft = pomoTotal;
  updatePomoUI();
}

function updatePomoUI() {
  const m = String(Math.floor(pomoLeft / 60)).padStart(2, '0');
  const s = String(pomoLeft % 60).padStart(2, '0');
  document.getElementById('timer-display').textContent = `${m}:${s}`;
  ring.style.strokeDashoffset = circ - (pomoLeft / pomoTotal) * circ;
}

document.getElementById('set-custom-pomo').addEventListener('click', () => {
  const val = parseInt(document.getElementById('custom-pomo-min').value, 10);
  if (val >= 1 && val <= 300) setPomoMinutes(val);
});

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setPomoMinutes(parseInt(btn.dataset.time, 10));
  });
});

document.getElementById('timer-toggle').addEventListener('click', function() {
  const t = translations[currentLang];
  if (pomoTimer) {
    clearInterval(pomoTimer); pomoTimer = null;
    this.textContent = t.startBtn;
  } else {
    this.textContent = t.pauseBtn;
    pomoTimer = setInterval(() => {
      if (pomoLeft > 0) { pomoLeft--; updatePomoUI(); }
      else {
        clearInterval(pomoTimer); pomoTimer = null;
        pomoCompleted++;
        localStorage.setItem(userKey('lifeOsPomoCount'), pomoCompleted);
        document.getElementById('pomo-completed-count').textContent = `${pomoCompleted}`;
        this.textContent = t.startBtn;
        alert("🎉 Done!");
      }
    }, 1000);
  }
});

document.getElementById('timer-reset').addEventListener('click', () => setPomoMinutes(Math.round(pomoTotal / 60)));
updatePomoUI();

// Ambient sounds
let audioCtx = null, noiseNode = null, currentSoundType = null;
function stopAmbientSound() { if (noiseNode) { noiseNode.disconnect(); noiseNode = null; } currentSoundType = null; }
function playAmbientSound(type) {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const bufferSize = 2 * audioCtx.sampleRate, buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate), data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.05;
  noiseNode = audioCtx.createBufferSource(); noiseNode.buffer = buffer; noiseNode.loop = true;
  noiseNode.connect(audioCtx.destination); noiseNode.start(0);
}
document.querySelectorAll('.sound-toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.sound, wasPlaying = currentSoundType === type;
    stopAmbientSound();
    if (!wasPlaying) { currentSoundType = type; playAmbientSound(type); btn.classList.add('playing'); }
    else { btn.classList.remove('playing'); }
  });
});

// ================= 9. GRAFIKLAR, QADAMLAR, KUNDALIK =================
let barChartInstance = null, lineChartInstance = null;
function renderCharts() {
  const barCtx = document.getElementById('barChart').getContext('2d');
  const lineCtx = document.getElementById('lineChart').getContext('2d');
  if (barChartInstance) barChartInstance.destroy();
  if (lineChartInstance) lineChartInstance.destroy();

  barChartInstance = new Chart(barCtx, {
    type: 'bar',
    data: { labels: habits.map(h => h.name), datasets: [{ label: 'Days', data: habits.map(h => h.days.filter(Boolean).length), backgroundColor: habits.map(h => h.color), borderRadius: 8 }] },
    options: { responsive: true, scales: { y: { beginAtZero: true, max: 30 } } }
  });

  const dailyTotals = Array.from({ length: 30 }, (_, dayIdx) => habits.reduce((sum, h) => sum + (h.days[dayIdx] ? 1 : 0), 0));
  lineChartInstance = new Chart(lineCtx, {
    type: 'line',
    data: { labels: Array.from({ length: 30 }, (_, i) => `${i + 1}`), datasets: [{ label: 'Activity', data: dailyTotals, borderColor: '#3b82f6', backgroundColor: 'rgba(59, 130, 246, 0.15)', fill: true, tension: 0.35 }] },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
}

let steps = parseInt(localStorage.getItem(userKey('lifeOsSteps')), 10) || 0;
function updateStepsUI() {
  document.getElementById('step-count-text').textContent = steps.toLocaleString();
  document.getElementById('step-progress-bar').style.width = `${Math.min((steps / 10000) * 100, 100)}%`;
}
updateStepsUI();

document.getElementById('step-form').addEventListener('submit', e => {
  e.preventDefault();
  const val = parseInt(document.getElementById('step-input').value, 10);
  if (val > 0) { steps += val; localStorage.setItem(userKey('lifeOsSteps'), steps); document.getElementById('step-input').value = ''; updateStepsUI(); }
});

function renderCalendar() {
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const grid = document.getElementById('calendar-grid');
  grid.innerHTML = '';
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement('div');
    cell.className = `cal-day ${d === now.getDate() ? 'today' : ''}`;
    cell.textContent = d;
    grid.appendChild(cell);
  }
}
renderCalendar();

let journals = JSON.parse(localStorage.getItem(userKey('lifeOsJournals'))) || [];
document.getElementById('journal-form').addEventListener('submit', e => {
  e.preventDefault();
  const text = document.getElementById('journal-text').value.trim();
  if (!text) return;
  journals.unshift({ date: new Date().toLocaleDateString(), text });
  localStorage.setItem(userKey('lifeOsJournals'), JSON.stringify(journals));
  document.getElementById('journal-text').value = '';
  renderJournals();
});
function renderJournals() {
  const list = document.getElementById('journal-list');
  list.innerHTML = '';
  journals.forEach(j => {
    const li = document.createElement('li');
    li.className = 'journal-item';
    li.innerHTML = `<strong>${j.date}</strong><p>${j.text}</p>`;
    list.appendChild(li);
  });
}
renderJournals();

function renderBadges() {
  const maxDays = habits.reduce((max, h) => Math.max(max, h.days.filter(Boolean).length), 0);
  const badges = [
    { icon: "🌱", title: "Seedling", desc: "3+ days", unlocked: maxDays >= 3 },
    { icon: "🌳", title: "Tree", desc: "23+ days", unlocked: maxDays >= 23 },
    { icon: "👟", title: "Walker", desc: "10k steps", unlocked: steps >= 10000 },
    { icon: "⏱️", title: "Focus", desc: "3+ Pomodoros", unlocked: pomoCompleted >= 3 }
  ];
  const grid = document.getElementById('badges-grid');
  grid.innerHTML = '';
  badges.forEach(b => {
    const div = document.createElement('div');
    div.className = `badge-card ${b.unlocked ? 'unlocked' : ''}`;
    div.innerHTML = `<span>${b.icon}</span><strong>${b.title}</strong><p>${b.desc}</p>`;
    grid.appendChild(div);
  });
}

// Backup (joriy profil uchun)
document.getElementById('export-btn').addEventListener('click', () => {
  const data = { profile: CURRENT_PROFILE, habits, dailyPlans, steps, journals, pomoCompleted, streakData };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `LifeOS_${CURRENT_PROFILE}_Backup.json`;
  a.click();
});

document.addEventListener('change', e => {
  if (e.target && e.target.id === 'import-input') {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        if (Array.isArray(data.habits)) localStorage.setItem(userKey('lifeOsHabits'), JSON.stringify(data.habits));
        if (Array.isArray(data.dailyPlans)) localStorage.setItem(userKey('lifeOsPlans'), JSON.stringify(data.dailyPlans));
        if (typeof data.steps === 'number') localStorage.setItem(userKey('lifeOsSteps'), data.steps);
        if (Array.isArray(data.journals)) localStorage.setItem(userKey('lifeOsJournals'), JSON.stringify(data.journals));
        if (typeof data.pomoCompleted === 'number') localStorage.setItem(userKey('lifeOsPomoCount'), data.pomoCompleted);
        if (data.streakData) localStorage.setItem(userKey('crystalStreak'), JSON.stringify(data.streakData));
        location.reload();
      } catch { alert("Error!"); }
    };
    reader.readAsText(file);
  }
});

// Dastlabki ishga tushirishda tilni o'rnatish
setLanguage(currentLang);
