// --- 1. Векторные иллюстрации (SVG) для всех продуктов и состояний ---
const VECTOR_SPRITES = {
    egg: `<svg class="vector-icon" viewBox="0 0 64 64"><ellipse cx="32" cy="34" rx="18" ry="23" fill="#f7e1c6" stroke="#8c5828" stroke-width="3"/><path d="M23,22 Q27,16 32,17" fill="none" stroke="#fff7e4" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    egg_cooked: `<svg class="vector-icon" viewBox="0 0 64 64"><path d="M13,34 C9,21 24,11 37,14 C50,17 56,28 51,41 C46,53 19,51 13,34 Z" fill="#ffffff" stroke="#8c5828" stroke-width="2.5"/><circle cx="33" cy="33" r="10" fill="#ffb703" stroke="#d97706" stroke-width="2"/><circle cx="30" cy="29" r="3" fill="#fff3b0"/></svg>`,
    bacon: `<svg class="vector-icon" viewBox="0 0 64 64"><path d="M12,20 Q23,12 32,20 T52,20 L52,44 Q41,52 32,44 T12,44 Z" fill="#e05a47" stroke="#6e241b" stroke-width="2.5"/><path d="M12,28 Q23,20 32,28 T52,28" fill="none" stroke="#ffd6a5" stroke-width="3"/><path d="M12,36 Q23,28 32,36 T52,36" fill="none" stroke="#ffd6a5" stroke-width="2.5"/></svg>`,
    bread: `<svg class="vector-icon" viewBox="0 0 64 64"><rect x="13" y="16" width="38" height="34" rx="7" fill="#e8b878" stroke="#6e3f24" stroke-width="3"/><rect x="18" y="21" width="28" height="24" rx="4" fill="#fff3d6" stroke="#d49a5a" stroke-width="1.5"/></svg>`,
    bread_cooked: `<svg class="vector-icon" viewBox="0 0 64 64"><rect x="13" y="16" width="38" height="34" rx="7" fill="#b86b28" stroke="#5c2c0c" stroke-width="3"/><rect x="18" y="21" width="28" height="24" rx="4" fill="#e8a85a" stroke="#9c5518" stroke-width="1.5"/></svg>`,
    dough: `<svg class="vector-icon" viewBox="0 0 64 64"><path d="M13,39 C13,21 51,21 51,39 C51,47 13,47 13,39 Z" fill="#fff2d6" stroke="#8c5828" stroke-width="2.5"/><path d="M22,30 Q32,25 42,30" fill="none" stroke="#e6ccb2" stroke-width="2" stroke-linecap="round"/></svg>`,
    dough_baked: `<svg class="vector-icon" viewBox="0 0 64 64"><path d="M12,37 C12,17 52,17 52,37 C52,47 12,47 12,37 Z" fill="#d97b29" stroke="#5c2c0c" stroke-width="2.5"/><path d="M20,28 Q32,22 44,28" fill="none" stroke="#f5a65b" stroke-width="3" stroke-linecap="round"/></svg>`,
    tomato: `<svg class="vector-icon" viewBox="0 0 64 64"><circle cx="32" cy="35" r="18" fill="#e63946" stroke="#6e161d" stroke-width="2.5"/><path d="M32,17 L28,11 L32,14 L36,11 Z" fill="#52b788" stroke="#2d6a4f" stroke-width="1.5"/><circle cx="26" cy="29" r="3.5" fill="#ff8fa3" opacity="0.7"/></svg>`,
    tomato_chopped: `<svg class="vector-icon" viewBox="0 0 64 64"><circle cx="22" cy="37" r="11" fill="#e63946" stroke="#6e161d" stroke-width="2"/><circle cx="42" cy="34" r="11" fill="#ff5964" stroke="#6e161d" stroke-width="2"/><circle cx="32" cy="22" r="9" fill="#e63946" stroke="#6e161d" stroke-width="2"/></svg>`,
    cheese: `<svg class="vector-icon" viewBox="0 0 64 64"><path d="M12,44 C12,24 52,24 52,44 C42,48 22,48 12,44 Z" fill="#ffd166" stroke="#8c5828" stroke-width="2.5"/><circle cx="26" cy="37" r="2.8" fill="#e09f3e"/><circle cx="38" cy="35" r="2.2" fill="#e09f3e"/></svg>`,
    pepper: `<svg class="vector-icon" viewBox="0 0 64 64"><rect x="21" y="21" width="22" height="29" rx="5" fill="#4a3728" stroke="#24180f" stroke-width="2.5"/><rect x="23" y="14" width="18" height="8" rx="2" fill="#d97706" stroke="#24180f" stroke-width="2"/><circle cx="28" cy="18" r="1.2" fill="#fff7e4"/><circle cx="32" cy="18" r="1.2" fill="#fff7e4"/><circle cx="36" cy="18" r="1.2" fill="#fff7e4"/><circle cx="28" cy="35" r="2.2" fill="#22170e"/><circle cx="35" cy="32" r="2.2" fill="#22170e"/><circle cx="33" cy="41" r="2.2" fill="#22170e"/></svg>`,
    salt: `<svg class="vector-icon" viewBox="0 0 64 64"><rect x="21" y="20" width="22" height="30" rx="5" fill="#f8f9fa" stroke="#495057" stroke-width="2.5"/><rect x="23" y="14" width="18" height="7" rx="2" fill="#ced4da" stroke="#495057" stroke-width="2"/><circle cx="28" cy="17" r="1.2" fill="#495057"/><circle cx="32" cy="17" r="1.2" fill="#495057"/><circle cx="36" cy="17" r="1.2" fill="#495057"/></svg>`
};

// Слои сборки блюда на тарелке: основа снизу, начинка по центру
const PLATE_LAYER_LAYOUTS = {
    bread:  { tx: 0,   ty: 5,   rot: -4,  z: 2 },
    dough:  { tx: 0,   ty: 5,   rot: 0,   z: 2 },
    tomato: { tx: -6,  ty: 2,   rot: -6,  z: 3 },
    egg:    { tx: 0,   ty: 1,   rot: 0,   z: 4 },
    bacon:  { tx: 2,   ty: -3,  rot: 8,   z: 5 },
    cheese: { tx: 0,   ty: 0,   rot: 0,   z: 5 },
    salt:   { tx: -14, ty: -12, rot: -14, z: 7 }
};

// Координаты мелких точек перца на тарелке (в процентах внутри круга тарелки)
const PEPPER_DOT_COORDS = [
    { x: 44, y: 42 }, { x: 52, y: 39 }, { x: 60, y: 45 }, { x: 48, y: 50 },
    { x: 56, y: 53 }, { x: 41, y: 55 }, { x: 63, y: 56 }, { x: 50, y: 61 },
    { x: 58, y: 48 }, { x: 45, y: 46 }, { x: 54, y: 44 }, { x: 61, y: 51 },
    { x: 47, y: 57 }, { x: 55, y: 59 }, { x: 39, y: 49 }, { x: 65, y: 48 }
];

function getIngredientVisual(key) {
    return VECTOR_SPRITES[key] || VECTOR_SPRITES.egg;
}

// --- 2. Звуки через Web Audio API ---
const soundFX = {
    enabled: true,
    ctx: null,
    ensureCtx() {
        if (!this.enabled) return null;
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        return this.ctx;
    },
    playTone(freq, duration, type = 'sine', volume = 0.06, slideTo = null) {
        const ctx = this.ensureCtx();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
        }
        gain.gain.setValueAtTime(volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
    },
    pop() { this.playTone(360, 0.08, 'sine', 0.05, 520); },
    drop() { this.playTone(220, 0.11, 'triangle', 0.06, 150); },
    chop() { this.playTone(680, 0.06, 'square', 0.03, 240); },
    sprinkle() { this.playTone(920, 0.05, 'triangle', 0.03, 640); },
    sizzle() { this.playTone(190, 0.07, 'sawtooth', 0.015, 250); },
    kettle() { this.playTone(880, 0.22, 'sine', 0.04, 1046); },
    success() {
        this.playTone(523.25, 0.14, 'triangle', 0.06);
        setTimeout(() => this.playTone(659.25, 0.14, 'triangle', 0.06), 110);
        setTimeout(() => this.playTone(783.99, 0.25, 'triangle', 0.07), 220);
    }
};

// --- 3. База данных ---
const ITEMS_DB = {
    egg: { id: 'egg', name: 'Яйцо', category: 'fridge', cookable: true, bakeable: false, choppable: false },
    bacon: { id: 'bacon', name: 'Бекон', category: 'fridge', cookable: true, bakeable: false, choppable: false },
    bread: { id: 'bread', name: 'Хлеб', category: 'fridge', cookable: true, bakeable: false, choppable: false },
    dough: { id: 'dough', name: 'Тесто', category: 'fridge', cookable: false, bakeable: true, choppable: false },
    tomato: { id: 'tomato', name: 'Помидор', category: 'fridge', cookable: false, bakeable: false, choppable: true },
    cheese: { id: 'cheese', name: 'Сыр', category: 'fridge', cookable: false, bakeable: false, choppable: true },
    pepper: { id: 'pepper', name: 'Перец', category: 'spices', cookable: false, bakeable: false, choppable: false },
    salt: { id: 'salt', name: 'Соль', category: 'spices', cookable: false, bakeable: false, choppable: false }
};

const RECIPES = [
    {
        id: 'breakfast_classic',
        guestAvatar: '🐱',
        guestQuote: '«Мурр, солнышко греет, хочется чего-нибудь тёплого...»',
        title: 'Завтрак с глазуньей',
        reward: 45,
        desc: 'Тарелка: тост, жареное яйцо, жареный бекон, перец',
        requirements: [
            { id: 'bread', state: 'cooked' },
            { id: 'egg', state: 'cooked' },
            { id: 'bacon', state: 'cooked' },
            { id: 'pepper', state: 'raw' }
        ],
        steps: '1. Пожарь хлеб, яйцо и бекон на сковороде. 2. Собери на тарелке: тост, яйцо, бекон и присыпь перцем.'
    },
    {
        id: 'bruschetta',
        guestAvatar: '🦊',
        guestQuote: '«Заглянул на минутку за свежей хрустящей брускеттой!»',
        title: 'Брускетта с томатами и сыром',
        reward: 35,
        desc: 'Тарелка: тост, нарезанный помидор, сыр, перец',
        requirements: [
            { id: 'bread', state: 'cooked' },
            { id: 'tomato', state: 'chopped' },
            { id: 'cheese', state: 'raw' },
            { id: 'pepper', state: 'raw' }
        ],
        steps: '1. Поджарь хлеб на сковороде. 2. Нарежь помидор на доске. 3. Собери на тарелке с сыром и присыпь перцем.'
    },
    {
        id: 'warm_bun_snack',
        guestAvatar: '🐻',
        guestQuote: '«Обожаю запах свежей выпечки из духовки к вечеру...»',
        title: 'Тёплая булочка с сыром',
        reward: 50,
        desc: 'Тарелка: выпеченное тесто, сыр, перец',
        requirements: [
            { id: 'dough', state: 'baked' },
            { id: 'cheese', state: 'raw' },
            { id: 'pepper', state: 'raw' }
        ],
        steps: '1. Перетащи тесто в духовку и включи духовку (♨️). 2. Когда испечётся, переложи на тарелку, добавь сыр (он расплавится!) и перец.'
    }
];

const TIME_MODES = [
    { id: 'morning', cls: 'time-morning', label: '☀️ Утро', note: '☀️ Утреннее солнышко в окне' },
    { id: 'sunset', cls: 'time-sunset', label: '🌅 Закат', note: '🌅 Тёплый закатный свет над кухней' },
    { id: 'night', cls: 'time-night', label: '🌙 Вечер', note: '🌙 Спокойный вечерний уют' }
];

// --- 4. Состояние игры ---
const state = {
    coins: 0,
    day: 1,
    minutesOfDay: 8 * 60,
    energy: 100,
    currentOrderIndex: 0,
    timeIndex: 0,
    stoveOn: false,
    ovenOn: false,
    boardItem: null,
    panItem: null,
    ovenItem: null,
    plateItems: [],
    draggedData: null,
    isPointerDragging: false
};

// --- 5. Инициализация ---
function initGame() {
    createDustParticles();
    applyTimeMode();
    renderHud();
    renderOrder();
    renderRecipeBook();
    setupEventListeners();
    setInterval(cookingLoop, 200);
    setInterval(valleyClockTick, 1500);
}

function valleyClockTick() {
    state.minutesOfDay += 5;
    if (state.energy < 100 && !state.stoveOn && !state.ovenOn) {
        state.energy = Math.min(100, state.energy + 1);
    }

    if (state.minutesOfDay >= 17 * 60 && state.minutesOfDay < 20 * 60 && state.timeIndex === 0) {
        state.timeIndex = 1;
        applyTimeMode();
    } else if (state.minutesOfDay >= 20 * 60 && state.timeIndex === 1) {
        state.timeIndex = 2;
        applyTimeMode();
    }

    if (state.minutesOfDay >= 24 * 60) {
        state.minutesOfDay = 8 * 60;
        state.day += 1;
        state.energy = 100;
        state.timeIndex = 0;
        applyTimeMode();
        showToast(`🌅 Наступил День ${state.day}! Силы полностью восстановлены.`);
    }
    renderHud();
}

function spendEnergy(amount) {
    state.energy = Math.max(0, state.energy - amount);
    renderHud();
}

function renderHud() {
    const hours = String(Math.floor(state.minutesOfDay / 60)).padStart(2, '0');
    const mins = String(state.minutesOfDay % 60).padStart(2, '0');
    document.getElementById('day-label').textContent = `День ${state.day}`;
    document.getElementById('clock-time').textContent = `${hours}:${mins}`;
    document.getElementById('energy-text').textContent = state.energy;

    const fill = document.getElementById('energy-fill');
    fill.style.width = state.energy + '%';
    fill.style.background = state.energy > 30
        ? 'linear-gradient(90deg, #74c69d, #52b788)'
        : 'linear-gradient(90deg, #f28482, #e07a5f)';
}

function spawnFloatingPopup(text, x, y) {
    const layer = document.getElementById('popups-layer');
    const el = document.createElement('div');
    el.className = 'floating-reward';
    el.textContent = text;
    el.style.left = (x || window.innerWidth * 0.5) + 'px';
    el.style.top = (y || window.innerHeight * 0.4) + 'px';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1200);
}

function createDustParticles() {
    const container = document.getElementById('dust-container');
    for (let i = 0; i < 18; i++) {
        const dust = document.createElement('div');
        dust.className = 'dust';
        dust.style.left = Math.random() * 75 + '%';
        dust.style.top = Math.random() * 75 + '%';
        dust.style.animationDelay = (Math.random() * 7) + 's';
        container.appendChild(dust);
    }
}

function applyTimeMode() {
    const container = document.getElementById('game-container');
    const btn = document.getElementById('btn-time');
    const mode = TIME_MODES[state.timeIndex];

    container.classList.remove('time-morning', 'time-sunset', 'time-night');
    container.classList.add(mode.cls);
    btn.textContent = mode.label;
}

function showToast(text) {
    const toast = document.getElementById('toast');
    toast.textContent = text;
    toast.classList.remove('hidden');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

function bounceStation(stationId) {
    const el = document.getElementById(stationId);
    if (!el) return;
    el.classList.remove('bounce');
    void el.offsetWidth;
    el.classList.add('bounce');
}

function spawnChopSparks() {
    const fx = document.getElementById('board-fx');
    if (!fx) return;
    for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        spark.className = 'chop-spark';
        const angle = (Math.PI * 2 * i) / 8;
        const dist = 22 + Math.random() * 18;
        spark.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
        spark.style.setProperty('--dy', Math.sin(angle) * dist - 10 + 'px');
        spark.style.left = '50%';
        spark.style.top = '50%';
        fx.appendChild(spark);
        setTimeout(() => spark.remove(), 550);
    }
}

function spawnPepperSprinkle() {
    const fx = document.getElementById('plate-sprinkle-fx');
    if (!fx) return;
    for (let i = 0; i < 18; i++) {
        const grain = document.createElement('div');
        grain.className = 'pepper-grain';
        const px = (Math.random() - 0.5) * 38;
        const py = (Math.random() - 0.35) * 28;
        grain.style.setProperty('--px', px + 'px');
        grain.style.setProperty('--py', py + 'px');
        grain.style.left = (44 + Math.random() * 36) + 'px';
        grain.style.top = (36 + Math.random() * 28) + 'px';
        grain.style.animationDelay = (i * 22) + 'ms';
        fx.appendChild(grain);
        setTimeout(() => grain.remove(), 750);
    }
}

function spawnOvenSteam() {
    const container = document.getElementById('oven-steam');
    if (!container) return;
    const bubble = document.createElement('div');
    bubble.className = 'steam-bubble';
    bubble.style.left = (35 + Math.random() * 45) + '%';
    bubble.style.top = '55%';
    container.appendChild(bubble);
    setTimeout(() => bubble.remove(), 1350);
}

function spawnKettleSteam() {
    const container = document.getElementById('kettle-steam');
    if (!container) return;
    for (let i = 0; i < 3; i++) {
        const b = document.createElement('div');
        b.className = 'steam-bubble';
        b.style.left = (i * 6) + 'px';
        b.style.top = '0px';
        container.appendChild(b);
        setTimeout(() => b.remove(), 1400);
    }
}

// --- 6. Перетаскивание мышью и пальцем ---
function attachPointerDrag(el, payload, iconKeyForGhost) {
    let startX = 0;
    let startY = 0;
    let moved = false;

    el.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        startX = e.clientX;
        startY = e.clientY;
        moved = false;
        state.draggedData = payload;
        state.isPointerDragging = true;
        soundFX.pop();

        const ghost = document.getElementById('drag-ghost');
        ghost.innerHTML = getIngredientVisual(iconKeyForGhost);
        ghost.style.left = e.clientX + 'px';
        ghost.style.top = e.clientY + 'px';
        ghost.classList.remove('hidden');

        el.setPointerCapture(e.pointerId);
    });

    el.addEventListener('pointermove', (e) => {
        if (!state.isPointerDragging || state.draggedData !== payload) return;
        if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
            moved = true;
        }
        const ghost = document.getElementById('drag-ghost');
        ghost.style.left = e.clientX + 'px';
        ghost.style.top = e.clientY + 'px';

        highlightDropZoneAt(e.clientX, e.clientY);
    });

    el.addEventListener('pointerup', (e) => {
        if (!state.isPointerDragging || state.draggedData !== payload) return;
        const ghost = document.getElementById('drag-ghost');
        ghost.classList.add('hidden');
        clearDropZoneHighlights();
        state.isPointerDragging = false;

        if (!moved && payload.source === 'board') {
            handleBoardChop(payload.item, e.clientX, e.clientY);
            state.draggedData = null;
            return;
        }

        const targetZone = findDropZoneAt(e.clientX, e.clientY);
        if (targetZone) {
            applyDropToZone(targetZone, e.clientX, e.clientY);
        }
        state.draggedData = null;
    });
}

function findDropZoneAt(x, y) {
    const zones = document.querySelectorAll('[data-zone]');
    for (const zone of zones) {
        const rect = zone.getBoundingClientRect();
        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
            return zone.dataset.zone;
        }
    }
    return null;
}

function highlightDropZoneAt(x, y) {
    clearDropZoneHighlights();
    const zones = document.querySelectorAll('[data-zone]');
    for (const zone of zones) {
        const rect = zone.getBoundingClientRect();
        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
            zone.classList.add('drag-over');
        }
    }
}

function clearDropZoneHighlights() {
    document.querySelectorAll('[data-zone]').forEach(z => z.classList.remove('drag-over'));
}

function applyDropToZone(targetZone, x, y) {
    if (!state.draggedData) return;
    const { source, item } = state.draggedData;

    if (source === 'board') state.boardItem = null;
    if (source === 'stove') state.panItem = null;
    if (source === 'oven') state.ovenItem = null;
    if (source === 'plate') state.plateItems = state.plateItems.filter(i => i !== item);

    item._isFresh = true;

    if (targetZone === 'board') {
        if (state.boardItem) {
            showToast('На доске уже лежит продукт!');
            return;
        }
        state.boardItem = item;
        soundFX.drop();
        bounceStation('station-board');
    } else if (targetZone === 'stove') {
        if (state.panItem) {
            showToast('Сковорода уже занята!');
            return;
        }
        state.panItem = item;
        soundFX.drop();
        bounceStation('station-stove');
    } else if (targetZone === 'oven') {
        if (state.ovenItem) {
            showToast('В духовке уже что-то выпекается!');
            return;
        }
        state.ovenItem = item;
        soundFX.drop();
        bounceStation('station-oven');
    } else if (targetZone === 'plate') {
        state.plateItems.push(item);
        if (item.id === 'pepper') {
            soundFX.sprinkle();
            spawnPepperSprinkle();
            showToast('🫙 Присыпали блюдо перцем!');
        } else {
            soundFX.drop();
        }
        bounceStation('station-plate');
    } else if (targetZone === 'sink') {
        soundFX.chop();
        bounceStation('station-sink');
        spawnFloatingPopup('💧', x, y);
        showToast('💧 Продукт выброшен в мойку');
    }

    renderStations();
}

function handleBoardChop(itemObj, x, y) {
    const meta = ITEMS_DB[itemObj.id];
    if (meta.choppable && itemObj.state === 'raw') {
        itemObj.state = 'chopped';
        itemObj._isFresh = true;
        spendEnergy(2);
        soundFX.chop();
        spawnChopSparks();
        spawnFloatingPopup('🔪 -2 ⚡', x, y);
        bounceStation('station-board');
        showToast(`🔪 ${itemObj.name} аккуратно нарезан!`);
        renderBoard();
    } else {
        showToast('Этот продукт не нужно нарезать');
    }
}

// --- 7. Шкафчики и холодильник ---
function openDrawer(category, title) {
    soundFX.pop();
    const drawer = document.getElementById('storage-drawer');
    const grid = document.getElementById('drawer-items');
    document.getElementById('drawer-title').textContent = title;
    grid.innerHTML = '';

    Object.values(ITEMS_DB)
        .filter(item => item.category === category)
        .forEach(item => {
            const slot = document.createElement('div');
            slot.className = 'storage-slot';
            slot.innerHTML = `${getIngredientVisual(item.id)}<span class="food-label">${item.name}</span>`;

            const payload = {
                source: 'storage',
                item: { id: item.id, name: item.name, state: 'raw', cookProgress: 0, _isFresh: true }
            };
            attachPointerDrag(slot, payload, item.id);
            grid.appendChild(slot);
        });

    drawer.classList.remove('hidden');
}

// --- 8. Отрисовка зон и сборка блюда на тарелке ---
function resolveIconKey(itemObj) {
    if (itemObj.id === 'egg' && itemObj.state === 'cooked') return 'egg_cooked';
    if (itemObj.id === 'bread' && itemObj.state === 'cooked') return 'bread_cooked';
    if (itemObj.id === 'tomato' && itemObj.state === 'chopped') return 'tomato_chopped';
    if (itemObj.id === 'dough' && itemObj.state === 'baked') return 'dough_baked';
    return itemObj.id;
}

function createFoodElement(itemObj, sourceZone) {
    const el = document.createElement('div');
    const isActivelyCooking =
        (sourceZone === 'stove' && state.stoveOn && ITEMS_DB[itemObj.id].cookable && itemObj.state !== 'burnt') ||
        (sourceZone === 'oven' && state.ovenOn && ITEMS_DB[itemObj.id].bakeable && itemObj.state !== 'burnt');

    const freshClass = itemObj._isFresh ? ' fresh-spawn' : '';
    itemObj._isFresh = false;

    const bakingClass = (sourceZone === 'oven' && isActivelyCooking) ? ' is-baking' : '';
    const cookingClass = (sourceZone !== 'oven' && isActivelyCooking) ? ' is-cooking' : '';

    el.className = `food-item ${itemObj.state}${freshClass}${cookingClass}${bakingClass}`;

    const iconKey = resolveIconKey(itemObj);

    let stateText = '';
    if (itemObj.state === 'chopped') stateText = ' (нарез.)';
    if (itemObj.state === 'cooked') stateText = ' (жар.)';
    if (itemObj.state === 'baked') stateText = ' (печ.)';
    if (itemObj.state === 'burnt') stateText = ' (сгор.)';

    el.innerHTML = `
        ${getIngredientVisual(iconKey)}
        <span class="food-label">${itemObj.name}${stateText}</span>
    `;

    const meta = ITEMS_DB[itemObj.id];
    const showProgress =
        (sourceZone === 'stove' && meta.cookable) ||
        (sourceZone === 'oven' && meta.bakeable);

    if (showProgress) {
        const barWrap = document.createElement('div');
        barWrap.className = 'cook-progress';
        const bar = document.createElement('div');
        bar.className = 'cook-progress-bar';
        bar.style.width = Math.min(itemObj.cookProgress, 100) + '%';
        if (itemObj.cookProgress >= 100) bar.style.background = '#e07a5f';
        if (itemObj.cookProgress >= 160) bar.style.background = '#222';
        barWrap.appendChild(bar);
        el.appendChild(barWrap);
    }

    attachPointerDrag(el, { source: sourceZone, item: itemObj }, iconKey);
    return el;
}

function createPlateLayerElement(itemObj, index) {
    const el = document.createElement('div');
    const freshClass = itemObj._isFresh ? ' fresh-layer' : '';
    itemObj._isFresh = false;

    const hasBakedBunOnPlate = state.plateItems.some(i => i.id === 'dough' && i.state === 'baked');
    const isMeltingCheeseOnBun = itemObj.id === 'cheese' && hasBakedBunOnPlate;

    const baseLayout = PLATE_LAYER_LAYOUTS[itemObj.id] || { tx: 0, ty: 0, rot: 0, z: 3 };
    const spreadOffset = (index % 3 - 1) * 3;
    const tx = baseLayout.tx + spreadOffset;
    const ty = baseLayout.ty;
    const rot = baseLayout.rot;

    const meltClass = isMeltingCheeseOnBun ? ' cheese-melt' : '';
    const zIndex = isMeltingCheeseOnBun ? 6 : (baseLayout.z + index);

    el.className = `plate-layer ${itemObj.state}${freshClass}${meltClass}`;
    el.style.setProperty('--tx', `${tx}px`);
    el.style.setProperty('--ty', `${ty}px`);
    el.style.setProperty('--rot', `${rot}deg`);
    el.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
    el.style.zIndex = String(zIndex);

    const iconKey = resolveIconKey(itemObj);
    el.innerHTML = getIngredientVisual(iconKey);

    attachPointerDrag(el, { source: 'plate', item: itemObj }, iconKey);
    return el;
}

function renderBoard() {
    const boardEl = document.getElementById('cutting-board');
    boardEl.innerHTML = '';
    if (state.boardItem) boardEl.appendChild(createFoodElement(state.boardItem, 'board'));
}

function renderStove() {
    const panEl = document.getElementById('pan-contents');
    panEl.innerHTML = '';
    if (state.panItem) panEl.appendChild(createFoodElement(state.panItem, 'stove'));

    const panFrame = document.getElementById('frying-pan');
    panFrame.classList.toggle('sizzling', Boolean(state.stoveOn && state.panItem && ITEMS_DB[state.panItem.id].cookable));
}

function renderOven() {
    const ovenEl = document.getElementById('oven-contents');
    ovenEl.innerHTML = '';
    if (state.ovenItem) ovenEl.appendChild(createFoodElement(state.ovenItem, 'oven'));

    document.getElementById('oven-warmth').classList.toggle('active', state.ovenOn);
    document.getElementById('baking-tray').classList.toggle('baking-active', Boolean(state.ovenOn && state.ovenItem));
}

function renderPlatePepperDots() {
    const dotsContainer = document.getElementById('plate-pepper-dots');
    dotsContainer.innerHTML = '';
    const pepperCount = state.plateItems.filter(i => i.id === 'pepper').length;
    if (pepperCount === 0) return;

    const activeDots = PEPPER_DOT_COORDS.slice(0, Math.min(PEPPER_DOT_COORDS.length, pepperCount * 10));
    activeDots.forEach((pt, idx) => {
        const dot = document.createElement('div');
        dot.className = 'pepper-settled-dot';
        dot.style.left = pt.x + '%';
        dot.style.top = pt.y + '%';
        dot.style.animationDelay = (idx * 18) + 'ms';
        dotsContainer.appendChild(dot);
    });
}

function renderPlate() {
    const assemblyEl = document.getElementById('plate-dish-assembly');
    assemblyEl.innerHTML = '';

    state.plateItems.forEach((item, idx) => {
        if (item.id === 'pepper') {
            item._isFresh = false;
            return;
        }
        assemblyEl.appendChild(createPlateLayerElement(item, idx));
    });

    renderPlatePepperDots();

    const serveBtn = document.getElementById('btn-serve');
    if (state.plateItems.length > 0) serveBtn.classList.remove('hidden');
    else serveBtn.classList.add('hidden');
}

function renderStations() {
    renderBoard();
    renderStove();
    renderOven();
    renderPlate();
}

// --- 9. Готовка, запекание и пар ---
let sizzleTick = 0;
let bakeSteamTick = 0;

function cookingLoop() {
    if (state.stoveOn && state.panItem) {
        const meta = ITEMS_DB[state.panItem.id];
        if (meta.cookable) {
            state.panItem.cookProgress += 6;
            sizzleTick++;
            if (sizzleTick % 3 === 0) soundFX.sizzle();

            if (state.panItem.cookProgress >= 100 && state.panItem.state === 'raw') {
                state.panItem.state = 'cooked';
                soundFX.pop();
                showToast(`🍳 ${state.panItem.name} готово! Пора снимать со сковороды.`);
            } else if (state.panItem.cookProgress >= 175 && state.panItem.state === 'cooked') {
                state.panItem.state = 'burnt';
                showToast(`💨 Ой! ${state.panItem.name} подгорело...`);
            }
            spawnSteam();
            renderStove();
        }
    }

    if (state.ovenOn && state.ovenItem) {
        const meta = ITEMS_DB[state.ovenItem.id];
        if (meta.bakeable) {
            state.ovenItem.cookProgress += 5;
            bakeSteamTick++;
            if (bakeSteamTick % 4 === 0) spawnOvenSteam();

            if (state.ovenItem.cookProgress >= 100 && state.ovenItem.state === 'raw') {
                state.ovenItem.state = 'baked';
                soundFX.pop();
                showToast(`🥐 ${state.ovenItem.name} румяно испеклось на противне!`);
            } else if (state.ovenItem.cookProgress >= 180 && state.ovenItem.state === 'baked') {
                state.ovenItem.state = 'burnt';
                showToast(`🔥 Ой! Выпечка в духовке подгорела...`);
            }
            renderOven();
        }
    }
}

function spawnSteam() {
    const container = document.getElementById('steam-container');
    const bubble = document.createElement('div');
    bubble.className = 'steam-bubble';
    bubble.style.left = (10 + Math.random() * 26) + 'px';
    bubble.style.top = '6px';
    container.appendChild(bubble);
    setTimeout(() => bubble.remove(), 1350);
}

// --- 10. Посетители, заказы и рецепты ---
function renderOrder() {
    const order = RECIPES[state.currentOrderIndex];
    const card = document.getElementById('current-order');
    document.getElementById('guest-avatar').textContent = order.guestAvatar;
    document.getElementById('guest-quote').textContent = order.guestQuote;
    document.getElementById('order-title').textContent = order.title;
    document.getElementById('order-desc').textContent = order.desc;
    card.classList.remove('pop');
    void card.offsetWidth;
    card.classList.add('pop');
}

function checkOrder(e) {
    const order = RECIPES[state.currentOrderIndex];
    if (state.plateItems.length !== order.requirements.length) {
        showToast('❌ Состав на тарелке не совпадает с заказом гостя!');
        return;
    }

    const isMatch = order.requirements.every(req =>
        state.plateItems.some(plateItem => plateItem.id === req.id && plateItem.state === req.state)
    );

    if (isMatch) {
        state.coins += order.reward;
        state.minutesOfDay += 25;
        spendEnergy(6);
        document.getElementById('coins-count').textContent = state.coins;
        soundFX.success();
        const rect = e?.currentTarget?.getBoundingClientRect();
        spawnFloatingPopup(`+${order.reward}g ❤️`, rect?.left || 200, rect?.top || 200);
        showToast(`🎉 ${order.guestAvatar} Гость доволен! +${order.reward}g`);
        state.plateItems = [];
        state.currentOrderIndex = (state.currentOrderIndex + 1) % RECIPES.length;
        renderOrder();
        renderPlate();
        renderHud();
    } else {
        showToast('🤔 Проверь нарезку, жарку, выпечку или перец!');
    }
}

function renderRecipeBook() {
    const list = document.getElementById('recipes-list');
    list.innerHTML = RECIPES.map(r => `
        <div class="recipe-item">
            <h4>${r.guestAvatar} ${r.title} (+${r.reward}g)</h4>
            <p>${r.steps}</p>
        </div>
    `).join('');
}

// --- 11. События ---
function setupEventListeners() {
    document.getElementById('zone-fridge').addEventListener('click', () => openDrawer('fridge', '❄️ Холодильник'));
    document.getElementById('zone-spices').addEventListener('click', () => openDrawer('spices', '🫙 Шкафчик со специями'));
    document.getElementById('zone-dishes').addEventListener('click', () => {
        soundFX.pop();
        showToast('🍽️ Доска, сковорода, духовка и тарелка готовы к работе!');
    });
    document.getElementById('window-plant').addEventListener('click', (e) => {
        e.stopPropagation();
        soundFX.pop();
        spawnFloatingPopup('🌿', e.clientX, e.clientY);
        showToast('🌿 Растение покачивается на ветерке долины!');
    });
    document.getElementById('hanging-plant').addEventListener('click', (e) => {
        e.stopPropagation();
        soundFX.pop();
        spawnFloatingPopup('🪴', e.clientX, e.clientY);
        showToast('🪴 Подвесное кашпо мягко качается!');
    });
    document.getElementById('cozy-kettle').addEventListener('click', (e) => {
        e.stopPropagation();
        soundFX.kettle();
        spawnKettleSteam();
        spawnFloatingPopup('🫖✨', e.clientX, e.clientY);
        showToast('🫖 Чайник тихо закипает — аромат трав наполняет кухню!');
    });
    document.getElementById('utensil-holder').addEventListener('click', (e) => {
        e.stopPropagation();
        soundFX.pop();
        showToast('🥄 Лопатки и вилки всегда под рукой!');
    });
    document.getElementById('btn-close-drawer').addEventListener('click', () => document.getElementById('storage-drawer').classList.add('hidden'));

    document.getElementById('btn-recipes').addEventListener('click', () => {
        soundFX.pop();
        document.getElementById('recipes-modal').classList.remove('hidden');
    });
    document.getElementById('btn-close-recipes').addEventListener('click', () => document.getElementById('recipes-modal').classList.add('hidden'));

    const stoveKnob = document.getElementById('btn-stove-toggle');
    stoveKnob.addEventListener('click', (e) => {
        e.stopPropagation();
        state.stoveOn = !state.stoveOn;
        stoveKnob.classList.toggle('on', state.stoveOn);
        document.getElementById('fire-ring').classList.toggle('active', state.stoveOn);
        soundFX.pop();
        showToast(state.stoveOn ? '🔥 Конфорка включена' : 'Конфорка выключена');
        renderStove();
    });

    const ovenKnob = document.getElementById('btn-oven-toggle');
    ovenKnob.addEventListener('click', (e) => {
        e.stopPropagation();
        state.ovenOn = !state.ovenOn;
        ovenKnob.classList.toggle('on', state.ovenOn);
        soundFX.pop();
        showToast(state.ovenOn ? '♨️ Духовка разогревается' : 'Духовка выключена');
        renderOven();
    });

    document.getElementById('btn-time').addEventListener('click', () => {
        state.timeIndex = (state.timeIndex + 1) % TIME_MODES.length;
        if (state.timeIndex === 0) {
            state.day += 1;
            state.minutesOfDay = 8 * 60;
            state.energy = 100;
        } else if (state.timeIndex === 1) {
            state.minutesOfDay = 17 * 60 + 30;
        } else {
            state.minutesOfDay = 21 * 60;
        }
        applyTimeMode();
        renderHud();
        soundFX.pop();
        showToast(TIME_MODES[state.timeIndex].note);
    });

    const soundBtn = document.getElementById('btn-sound');
    soundBtn.addEventListener('click', () => {
        soundFX.enabled = !soundFX.enabled;
        soundBtn.classList.toggle('muted', !soundFX.enabled);
        soundBtn.textContent = soundFX.enabled ? '🔊' : '🔇';
        showToast(soundFX.enabled ? '🔊 Звуки включены' : '🔇 Звуки выключены');
    });

    document.getElementById('btn-serve').addEventListener('click', checkOrder);
}

initGame();
