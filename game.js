// --- 1. Иллюстрации ингредиентов (с резервным SVG) ---
const IMAGE_ASSETS = {
    egg_cooked: 'assets/egg-cooked.jpg',
    bacon: 'assets/bacon-toast.jpg',
    bread: 'assets/bacon-toast.jpg',
    tomato_chopped: 'assets/veggies.jpg',
    cheese: 'assets/veggies.jpg',
    herbs: 'assets/veggies.jpg'
};

const FALLBACK_SVG = {
    egg: `<svg viewBox="0 0 64 64" width="40" height="40"><ellipse cx="32" cy="34" rx="18" ry="23" fill="#f7e1c6" stroke="#c9a679" stroke-width="3"/></svg>`,
    egg_cooked: `<svg viewBox="0 0 64 64" width="42" height="42"><path d="M14,34 C10,22 24,12 36,15 C48,18 55,28 50,40 C45,52 20,50 14,34 Z" fill="#ffffff" stroke="#e0dcd3" stroke-width="2"/><circle cx="33" cy="33" r="9" fill="#ffb703"/></svg>`,
    bacon: `<svg viewBox="0 0 64 64" width="40" height="40"><path d="M12,22 Q24,14 32,22 T52,22 L52,42 Q40,50 32,42 T12,42 Z" fill="#d9534f" stroke="#a94442" stroke-width="2"/></svg>`,
    bread: `<svg viewBox="0 0 64 64" width="40" height="40"><path d="M14,24 C14,14 50,14 50,24 L48,48 C48,51 16,51 16,48 Z" fill="#e6b87d" stroke="#9c6635" stroke-width="3"/></svg>`,
    tomato: `<svg viewBox="0 0 64 64" width="40" height="40"><circle cx="32" cy="35" r="18" fill="#e63946" stroke="#9e2a2b" stroke-width="2"/></svg>`,
    tomato_chopped: `<svg viewBox="0 0 64 64" width="40" height="40"><circle cx="23" cy="36" r="12" fill="#e63946"/><circle cx="41" cy="32" r="12" fill="#ff758f"/></svg>`,
    cheese: `<svg viewBox="0 0 64 64" width="40" height="40"><polygon points="12,44 52,44 44,20" fill="#ffd166" stroke="#e09f3e" stroke-width="2"/></svg>`,
    herbs: `<svg viewBox="0 0 64 64" width="38" height="38"><path d="M20,44 Q32,20 44,18 Q36,36 20,44 Z" fill="#52b788"/></svg>`,
    salt: `<svg viewBox="0 0 64 64" width="38" height="38"><rect x="22" y="22" width="20" height="28" rx="4" fill="#f8f9fa" stroke="#adb5bd" stroke-width="2"/></svg>`
};

function getIngredientVisual(key) {
    const imgSrc = IMAGE_ASSETS[key];
    const fallback = FALLBACK_SVG[key] || FALLBACK_SVG.egg;
    if (!imgSrc) return fallback;
    return `<img src="${imgSrc}" alt="${key}" class="sprite-img" onerror="this.outerHTML=${JSON.stringify(fallback)}">`;
}

// --- 2. Мягкий звук через Web Audio API (без внешних файлов) ---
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
    sizzle() { this.playTone(190, 0.07, 'sawtooth', 0.015, 250); },
    success() {
        this.playTone(523.25, 0.14, 'triangle', 0.06);
        setTimeout(() => this.playTone(659.25, 0.14, 'triangle', 0.06), 110);
        setTimeout(() => this.playTone(783.99, 0.25, 'triangle', 0.07), 220);
    }
};

// --- 3. База данных продуктов и рецептов ---
const ITEMS_DB = {
    egg: { id: 'egg', name: 'Яйцо', category: 'fridge', cookable: true, choppable: false },
    bacon: { id: 'bacon', name: 'Бекон', category: 'fridge', cookable: true, choppable: false },
    bread: { id: 'bread', name: 'Хлеб', category: 'fridge', cookable: true, choppable: false },
    tomato: { id: 'tomato', name: 'Помидор', category: 'fridge', cookable: false, choppable: true },
    cheese: { id: 'cheese', name: 'Сыр', category: 'fridge', cookable: false, choppable: true },
    herbs: { id: 'herbs', name: 'Зелень', category: 'spices', cookable: false, choppable: false },
    salt: { id: 'salt', name: 'Соль', category: 'spices', cookable: false, choppable: false }
};

const RECIPES = [
    {
        id: 'breakfast_classic',
        title: 'Завтрак с глазуньей',
        reward: 45,
        desc: 'Тарелка: жареное яйцо, жареный бекон, тост, зелень',
        requirements: [
            { id: 'egg', state: 'cooked' },
            { id: 'bacon', state: 'cooked' },
            { id: 'bread', state: 'cooked' },
            { id: 'herbs', state: 'raw' }
        ],
        steps: '1. Пожарь яйцо, бекон и хлеб на сковороде. 2. Переложи на тарелку и добавь зелень из шкафчика специй.'
    },
    {
        id: 'bruschetta',
        title: 'Брускетта с томатами и сыром',
        reward: 35,
        desc: 'Тарелка: тост, нарезанный помидор, сыр, зелень',
        requirements: [
            { id: 'bread', state: 'cooked' },
            { id: 'tomato', state: 'chopped' },
            { id: 'cheese', state: 'raw' },
            { id: 'herbs', state: 'raw' }
        ],
        steps: '1. Поджарь хлеб на сковороде. 2. Нарежь помидор на доске (тапни по нему). 3. Собери всё на тарелке с сыром и зеленью.'
    }
];

// --- 4. Состояние игры ---
const state = {
    coins: 0,
    currentOrderIndex: 0,
    stoveOn: false,
    boardItem: null,
    panItem: null,
    plateItems: [],
    draggedData: null,
    isPointerDragging: false
};

// --- 5. Инициализация ---
function initGame() {
    createDustParticles();
    renderOrder();
    renderRecipeBook();
    setupEventListeners();
    setInterval(cookingLoop, 200);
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
    for (let i = 0; i < 7; i++) {
        const spark = document.createElement('div');
        spark.className = 'chop-spark';
        const angle = (Math.PI * 2 * i) / 7;
        const dist = 20 + Math.random() * 18;
        spark.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
        spark.style.setProperty('--dy', Math.sin(angle) * dist - 10 + 'px');
        spark.style.left = '50%';
        spark.style.top = '50%';
        fx.appendChild(spark);
        setTimeout(() => spark.remove(), 550);
    }
}

// --- 6. Перетаскивание мышью и пальцем (Pointer Events) ---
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
            handleBoardChop(payload.item);
            state.draggedData = null;
            return;
        }

        const targetZone = findDropZoneAt(e.clientX, e.clientY);
        if (targetZone) {
            applyDropToZone(targetZone);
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

function applyDropToZone(targetZone) {
    if (!state.draggedData) return;
    const { source, item } = state.draggedData;

    if (source === 'board') state.boardItem = null;
    if (source === 'stove') state.panItem = null;
    if (source === 'plate') state.plateItems = state.plateItems.filter(i => i !== item);

    if (targetZone === 'board') {
        if (state.boardItem) {
            showToast('На доске уже лежит продукт!');
        } else {
            state.boardItem = item;
            soundFX.drop();
            bounceStation('station-board');
        }
    } else if (targetZone === 'stove') {
        if (state.panItem) {
            showToast('Сковорода уже занята!');
        } else {
            state.panItem = item;
            soundFX.drop();
            bounceStation('station-stove');
        }
    } else if (targetZone === 'plate') {
        state.plateItems.push(item);
        soundFX.drop();
        bounceStation('station-plate');
    } else if (targetZone === 'sink') {
        soundFX.chop();
        bounceStation('station-sink');
        showToast('💧 Продукт выброшен в раковину');
    }

    renderStations();
}

function handleBoardChop(itemObj) {
    const meta = ITEMS_DB[itemObj.id];
    if (meta.choppable && itemObj.state === 'raw') {
        itemObj.state = 'chopped';
        soundFX.chop();
        spawnChopSparks();
        bounceStation('station-board');
        showToast(`🔪 ${itemObj.name} аккуратно нарезан!`);
        renderStations();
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
                item: { id: item.id, name: item.name, state: 'raw', cookProgress: 0 }
            };
            attachPointerDrag(slot, payload, item.id);
            grid.appendChild(slot);
        });

    drawer.classList.remove('hidden');
}

// --- 8. Отрисовка зон ---
function createFoodElement(itemObj, sourceZone) {
    const el = document.createElement('div');
    el.className = `food-item ${itemObj.state}`;

    let iconKey = itemObj.id;
    if (itemObj.id === 'egg' && itemObj.state === 'cooked') iconKey = 'egg_cooked';
    if (itemObj.id === 'tomato' && itemObj.state === 'chopped') iconKey = 'tomato_chopped';

    let stateText = '';
    if (itemObj.state === 'chopped') stateText = ' (нарез.)';
    if (itemObj.state === 'cooked') stateText = ' (гот.)';
    if (itemObj.state === 'burnt') stateText = ' (сгор.)';

    el.innerHTML = `
        ${getIngredientVisual(iconKey)}
        <span class="food-label">${itemObj.name}${stateText}</span>
    `;

    if (sourceZone === 'stove' && ITEMS_DB[itemObj.id].cookable) {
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

function renderStations() {
    const boardEl = document.getElementById('cutting-board');
    boardEl.innerHTML = '';
    if (state.boardItem) {
        boardEl.appendChild(createFoodElement(state.boardItem, 'board'));
    }

    const panEl = document.getElementById('pan-contents');
    panEl.innerHTML = '';
    if (state.panItem) {
        panEl.appendChild(createFoodElement(state.panItem, 'stove'));
    }

    const panFrame = document.getElementById('frying-pan');
    panFrame.classList.toggle('sizzling', Boolean(state.stoveOn && state.panItem && ITEMS_DB[state.panItem.id].cookable));

    const plateEl = document.getElementById('serving-plate');
    plateEl.innerHTML = '';
    state.plateItems.forEach(item => {
        plateEl.appendChild(createFoodElement(item, 'plate'));
    });

    const serveBtn = document.getElementById('btn-serve');
    if (state.plateItems.length > 0) {
        serveBtn.classList.remove('hidden');
    } else {
        serveBtn.classList.add('hidden');
    }
}

// --- 9. Готовка и пар ---
let sizzleTick = 0;

function cookingLoop() {
    if (!state.stoveOn || !state.panItem) return;

    const meta = ITEMS_DB[state.panItem.id];
    if (!meta.cookable) return;

    state.panItem.cookProgress += 6;
    sizzleTick++;

    if (sizzleTick % 3 === 0) {
        soundFX.sizzle();
    }

    if (state.panItem.cookProgress >= 100 && state.panItem.state === 'raw') {
        state.panItem.state = 'cooked';
        soundFX.pop();
        showToast(`🍳 ${state.panItem.name} готово! Пора снимать со сковороды.`);
    } else if (state.panItem.cookProgress >= 175 && state.panItem.state === 'cooked') {
        state.panItem.state = 'burnt';
        showToast(`💨 Ой! ${state.panItem.name} подгорело...`);
    }

    spawnSteam();
    renderStations();
}

function spawnSteam() {
    const container = document.getElementById('steam-container');
    const bubble = document.createElement('div');
    bubble.className = 'steam-bubble';
    bubble.style.left = (16 + Math.random() * 40) + 'px';
    bubble.style.top = '14px';
    container.appendChild(bubble);
    setTimeout(() => bubble.remove(), 1400);
}

// --- 10. Заказы и рецепты ---
function renderOrder() {
    const order = RECIPES[state.currentOrderIndex];
    const card = document.getElementById('current-order');
    document.getElementById('order-title').textContent = order.title;
    document.getElementById('order-desc').textContent = order.desc;
    card.classList.remove('pop');
    void card.offsetWidth;
    card.classList.add('pop');
}

function checkOrder() {
    const order = RECIPES[state.currentOrderIndex];
    if (state.plateItems.length !== order.requirements.length) {
        showToast('❌ Состав на тарелке не совпадает с заказом!');
        return;
    }

    const isMatch = order.requirements.every(req =>
        state.plateItems.some(plateItem => plateItem.id === req.id && plateItem.state === req.state)
    );

    if (isMatch) {
        state.coins += order.reward;
        document.getElementById('coins-count').textContent = state.coins;
        soundFX.success();
        showToast(`🎉 Заказ выполнен! +${order.reward} монет`);
        state.plateItems = [];
        state.currentOrderIndex = (state.currentOrderIndex + 1) % RECIPES.length;
        renderOrder();
        renderStations();
    } else {
        showToast('🤔 Проверь степень готовности или нарезку продуктов!');
    }
}

function renderRecipeBook() {
    const list = document.getElementById('recipes-list');
    list.innerHTML = RECIPES.map(r => `
        <div class="recipe-item">
            <h4>${r.title} (+${r.reward} 🪙)</h4>
            <p>${r.steps}</p>
        </div>
    `).join('');
}

// --- 11. События ---
function setupEventListeners() {
    document.getElementById('zone-fridge').addEventListener('click', () => openDrawer('fridge', '❄️ Холодильник'));
    document.getElementById('zone-spices').addEventListener('click', () => openDrawer('spices', '🌿 Шкафчик со специями'));
    document.getElementById('zone-dishes').addEventListener('click', () => {
        soundFX.pop();
        showToast('🍽️ Вся необходимая посуда уже расставлена на столе!');
    });
    document.getElementById('window-plant').addEventListener('click', (e) => {
        e.stopPropagation();
        soundFX.pop();
        showToast('🌿 Растение радо солнечному утру!');
    });
    document.getElementById('btn-close-drawer').addEventListener('click', () => document.getElementById('storage-drawer').classList.add('hidden'));

    document.getElementById('btn-recipes').addEventListener('click', () => {
        soundFX.pop();
        document.getElementById('recipes-modal').classList.remove('hidden');
    });
    document.getElementById('btn-close-recipes').addEventListener('click', () => document.getElementById('recipes-modal').classList.add('hidden'));

    const knob = document.getElementById('btn-stove-toggle');
    knob.addEventListener('click', () => {
        state.stoveOn = !state.stoveOn;
        knob.classList.toggle('on', state.stoveOn);
        document.getElementById('fire-ring').classList.toggle('active', state.stoveOn);
        soundFX.pop();
        showToast(state.stoveOn ? '🔥 Конфорка включена' : 'Конфорка выключена');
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
