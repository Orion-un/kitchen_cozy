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
    egg: `<svg viewBox="0 0 64 64" width="42" height="42"><ellipse cx="32" cy="34" rx="18" ry="23" fill="#f7e1c6" stroke="#c9a679" stroke-width="3"/></svg>`,
    egg_cooked: `<svg viewBox="0 0 64 64" width="46" height="46"><path d="M14,34 C10,22 24,12 36,15 C48,18 55,28 50,40 C45,52 20,50 14,34 Z" fill="#ffffff" stroke="#e0dcd3" stroke-width="2"/><circle cx="33" cy="33" r="9" fill="#ffb703"/></svg>`,
    bacon: `<svg viewBox="0 0 64 64" width="44" height="44"><path d="M12,22 Q24,14 32,22 T52,22 L52,42 Q40,50 32,42 T12,42 Z" fill="#d9534f" stroke="#a94442" stroke-width="2"/><path d="M12,29 Q24,21 32,29 T52,29" fill="none" stroke="#f9dcc4" stroke-width="4"/></svg>`,
    bread: `<svg viewBox="0 0 64 64" width="44" height="44"><path d="M14,24 C14,14 50,14 50,24 L48,48 C48,51 16,51 16,48 Z" fill="#e6b87d" stroke="#9c6635" stroke-width="3"/></svg>`,
    tomato: `<svg viewBox="0 0 64 64" width="42" height="42"><circle cx="32" cy="35" r="18" fill="#e63946" stroke="#9e2a2b" stroke-width="2"/><path d="M32,17 L26,23 M32,17 L38,23 M32,17 L32,25" stroke="#2a9d8f" stroke-width="3" stroke-linecap="round"/></svg>`,
    tomato_chopped: `<svg viewBox="0 0 64 64" width="44" height="44"><circle cx="23" cy="36" r="12" fill="#e63946" stroke="#9e2a2b" stroke-width="2"/><circle cx="41" cy="32" r="12" fill="#ff758f" stroke="#9e2a2b" stroke-width="2"/></svg>`,
    cheese: `<svg viewBox="0 0 64 64" width="42" height="42"><polygon points="12,44 52,44 44,20" fill="#ffd166" stroke="#e09f3e" stroke-width="2"/><circle cx="34" cy="36" r="3" fill="#e09f3e"/><circle cx="42" cy="39" r="2" fill="#e09f3e"/></svg>`,
    herbs: `<svg viewBox="0 0 64 64" width="40" height="40"><path d="M20,44 Q32,20 44,18 Q36,36 20,44 Z" fill="#52b788"/><path d="M16,36 Q26,22 36,24 Q28,36 16,36 Z" fill="#40916c"/></svg>`,
    salt: `<svg viewBox="0 0 64 64" width="40" height="40"><rect x="22" y="22" width="20" height="28" rx="4" fill="#f8f9fa" stroke="#adb5bd" stroke-width="2"/><rect x="24" y="16" width="16" height="6" rx="2" fill="#6c757d"/></svg>`
};

function getIngredientVisual(key) {
    const imgSrc = IMAGE_ASSETS[key];
    const fallback = FALLBACK_SVG[key] || FALLBACK_SVG.egg;
    if (!imgSrc) return fallback;
    return `<img src="${imgSrc}" alt="${key}" class="sprite-img" onerror="this.outerHTML=${JSON.stringify(fallback)}">`;
}

// --- 2. База данных продуктов и рецептов ---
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
        steps: '1. Пожарь яйцо, бекон и хлеб на сковороде. 2. Переложи на тарелку и добавь свежую зелень из шкафчика специй.'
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
        steps: '1. Поджарь хлеб на сковороде. 2. Нарежь помидор на доске (кликни по нему). 3. Собери всё на тарелке с сыром и зеленью.'
    }
];

// --- 3. Состояние игры ---
const state = {
    coins: 0,
    currentOrderIndex: 0,
    stoveOn: false,
    boardItem: null,
    panItem: null,
    plateItems: [],
    draggedData: null
};

// --- 4. Инициализация интерфейса и атмосферы ---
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
        dust.style.left = Math.random() * 65 + '%';
        dust.style.top = Math.random() * 75 + '%';
        dust.style.animationDelay = (Math.random() * 6) + 's';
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

// --- 5. Управление шкафчиками и холодильником ---
function openDrawer(category, title) {
    const drawer = document.getElementById('storage-drawer');
    const grid = document.getElementById('drawer-items');
    document.getElementById('drawer-title').textContent = title;
    grid.innerHTML = '';

    Object.values(ITEMS_DB)
        .filter(item => item.category === category)
        .forEach(item => {
            const slot = document.createElement('div');
            slot.className = 'storage-slot';
            slot.draggable = true;
            slot.innerHTML = `${getIngredientVisual(item.id)}<span class="food-label">${item.name}</span>`;

            slot.addEventListener('dragstart', () => {
                state.draggedData = {
                    source: 'storage',
                    item: { id: item.id, name: item.name, state: 'raw', cookProgress: 0 }
                };
            });

            grid.appendChild(slot);
        });

    drawer.classList.remove('hidden');
}

// --- 6. Отрисовка ингредиентов на рабочих зонах ---
function createFoodElement(itemObj, sourceZone) {
    const el = document.createElement('div');
    el.className = `food-item ${itemObj.state}`;
    el.draggable = true;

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

    // Прогресс-бар если на сковороде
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

    // Клик по доске — нарезка
    if (sourceZone === 'board') {
        el.addEventListener('click', () => {
            const meta = ITEMS_DB[itemObj.id];
            if (meta.choppable && itemObj.state === 'raw') {
                itemObj.state = 'chopped';
                showToast(`🔪 ${itemObj.name} аккуратно нарезан!`);
                renderStations();
            } else {
                showToast('Этот продукт не нужно нарезать');
            }
        });
    }

    el.addEventListener('dragstart', () => {
        state.draggedData = { source: sourceZone, item: itemObj };
    });

    return el;
}

function renderStations() {
    // Доска
    const boardEl = document.getElementById('cutting-board');
    boardEl.innerHTML = '';
    if (state.boardItem) {
        boardEl.appendChild(createFoodElement(state.boardItem, 'board'));
    }

    // Сковорода
    const panEl = document.getElementById('pan-contents');
    panEl.innerHTML = '';
    if (state.panItem) {
        panEl.appendChild(createFoodElement(state.panItem, 'stove'));
    }

    // Тарелка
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

// --- 7. Цикл готовки и анимация пара ---
function cookingLoop() {
    if (!state.stoveOn || !state.panItem) return;

    const meta = ITEMS_DB[state.panItem.id];
    if (!meta.cookable) return;

    state.panItem.cookProgress += 6;

    if (state.panItem.cookProgress >= 100 && state.panItem.state === 'raw') {
        state.panItem.state = 'cooked';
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
    bubble.style.left = (25 + Math.random() * 45) + 'px';
    bubble.style.top = '20px';
    container.appendChild(bubble);
    setTimeout(() => bubble.remove(), 1400);
}

// --- 8. Проверка заказов и книга рецептов ---
function renderOrder() {
    const order = RECIPES[state.currentOrderIndex];
    document.getElementById('order-title').textContent = order.title;
    document.getElementById('order-desc').textContent = order.desc;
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

// --- 9. Обработчики событий и Drag-and-Drop ---
function setupEventListeners() {
    document.getElementById('zone-fridge').addEventListener('click', () => openDrawer('fridge', '❄️ Холодильник'));
    document.getElementById('zone-spices').addEventListener('click', () => openDrawer('spices', '🌿 Шкафчик со специями'));
    document.getElementById('zone-dishes').addEventListener('click', () => showToast('🍽️ Вся необходимая посуда уже расставлена на столе!'));
    document.getElementById('btn-close-drawer').addEventListener('click', () => document.getElementById('storage-drawer').classList.add('hidden'));

    document.getElementById('btn-recipes').addEventListener('click', () => document.getElementById('recipes-modal').classList.remove('hidden'));
    document.getElementById('btn-close-recipes').addEventListener('click', () => document.getElementById('recipes-modal').classList.add('hidden'));

    document.getElementById('btn-stove-toggle').addEventListener('click', () => {
        state.stoveOn = !state.stoveOn;
        document.getElementById('fire-ring').classList.toggle('active', state.stoveOn);
        showToast(state.stoveOn ? '🔥 Конфорка включена' : 'Конфорка выключена');
    });

    document.getElementById('btn-serve').addEventListener('click', checkOrder);

    // Настройка Drop-зон
    const dropZones = document.querySelectorAll('[data-zone]');
    dropZones.forEach(zone => {
        zone.addEventListener('dragover', e => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));

        zone.addEventListener('drop', e => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            if (!state.draggedData) return;

            const targetZone = zone.dataset.zone;
            const { source, item } = state.draggedData;

            // Очистка старого места, если перетащили со стола или сковороды
            if (source === 'board') state.boardItem = null;
            if (source === 'stove') state.panItem = null;
            if (source === 'plate') state.plateItems = state.plateItems.filter(i => i !== item);

            // Помещение в новую зону
            if (targetZone === 'board') {
                if (state.boardItem) showToast('На доске уже лежит продукт!');
                else state.boardItem = item;
            } else if (targetZone === 'stove') {
                if (state.panItem) showToast('Сковорода уже занята!');
                else state.panItem = item;
            } else if (targetZone === 'plate') {
                state.plateItems.push(item);
            } else if (targetZone === 'sink') {
                showToast('💧 Продукт выброшен в раковину');
            }

            state.draggedData = null;
            renderStations();
        });
    });
}

// Запуск игры
initGame();