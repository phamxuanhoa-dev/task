// Zen Task Manager Script

// Data structure
const tables = {
    '1-6': [1, 2, 3, 4, 5, 6],
    '10-14': [10, 11, 12, 13, 14],
    '20-25': [20, 21, 22, 23, 24, 25],
    '31-34': [31, 32, 33, 34]
};

const items = ['醬油', '七味', '塩胡椒', '割箸', 'ペーパー', 'お冷'];
const prepItems = ['lam-dau', 'minikaisho', 'do-sot'];

// Load data from localStorage
let tableStates = JSON.parse(localStorage.getItem('tableStates')) || {};
let prepStates = JSON.parse(localStorage.getItem('prepStates')) || {};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    initTables();
    initPrep();
    initReset();
});

// Tab filtering
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const group = tab.dataset.group;
            renderTables(group);
        });
    });
    renderTables('1-6'); // Default
}

// Render tables for selected group
function renderTables(group) {
    const grid = document.getElementById('tables-grid');
    grid.innerHTML = '';
    tables[group].forEach(tableNum => {
        const card = createTableCard(tableNum);
        grid.appendChild(card);
    });
}

// Create table card
function createTableCard(tableNum) {
    const card = document.createElement('div');
    card.className = 'table-card';
    card.id = `table-${tableNum}`;

    const title = document.createElement('div');
    title.className = 'table-title';
    title.textContent = `Bàn ${tableNum}`;
    card.appendChild(title);

    const itemsGrid = document.createElement('div');
    itemsGrid.className = 'items-grid';

    items.forEach((item, index) => {
        const btn = document.createElement('button');
        btn.className = 'item-btn';
        btn.dataset.table = tableNum;
        btn.dataset.item = index;

        const icon = document.createElement('span');
        icon.className = 'status-icon';
        icon.textContent = getStatusIcon(tableNum, index);
        btn.appendChild(icon);

        const name = document.createElement('span');
        name.className = 'item-name';
        name.textContent = item;
        btn.appendChild(name);

        if (isCompleted(tableNum, index)) {
            btn.classList.add('completed');
        }

        btn.addEventListener('click', () => toggleItem(tableNum, index));
        itemsGrid.appendChild(btn);
    });

    card.appendChild(itemsGrid);
    updateCardColor(card, tableNum);
    return card;
}

// Get status icon
function getStatusIcon(tableNum, itemIndex) {
    return isCompleted(tableNum, itemIndex) ? '✓' : '✗';
}

// Check if item is completed
function isCompleted(tableNum, itemIndex) {
    return tableStates[tableNum] && tableStates[tableNum][itemIndex];
}

// Toggle item status
function toggleItem(tableNum, itemIndex) {
    if (!tableStates[tableNum]) tableStates[tableNum] = {};
    tableStates[tableNum][itemIndex] = !tableStates[tableNum][itemIndex];
    saveData();
    renderTables(getActiveGroup());
    updateCardColor(document.getElementById(`table-${tableNum}`), tableNum);
}

// Update card color based on completion count
function updateCardColor(card, tableNum) {
    const completedCount = Object.values(tableStates[tableNum] || {}).filter(Boolean).length;
    card.classList.remove('incomplete', 'in-progress', 'complete');
    if (completedCount <= 1) {
        card.classList.add('incomplete');
    } else if (completedCount <= 5) {
        card.classList.add('in-progress');
    } else {
        card.classList.add('complete');
    }
}

// Get active group
function getActiveGroup() {
    return document.querySelector('.tab.active').dataset.group;
}

// Initialize tables (for initial render)
function initTables() {
    // Already handled in renderTables
}

// Prep section
function initPrep() {
    const cards = document.querySelectorAll('.prep-card');
    cards.forEach(card => {
        const item = card.dataset.item;
        updatePrepCard(card, item);
        card.addEventListener('click', () => togglePrep(item, card));
    });
}

// Update prep card
function updatePrepCard(card, item) {
    const icon = card.querySelector('.status-icon');
    const isCompleted = prepStates[item];
    icon.textContent = isCompleted ? '✓' : '✗';
    card.classList.toggle('completed', isCompleted);
}

// Toggle prep item
function togglePrep(item, card) {
    prepStates[item] = !prepStates[item];
    saveData();
    updatePrepCard(card, item);
}

// Reset button
function initReset() {
    const resetBtn = document.getElementById('reset-btn');
    resetBtn.addEventListener('click', () => {
        if (confirm('Bạn có chắc muốn reset tất cả?')) {
            tableStates = {};
            prepStates = {};
            saveData();
            renderTables(getActiveGroup());
            initPrep();
        }
    });
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('tableStates', JSON.stringify(tableStates));
    localStorage.setItem('prepStates', JSON.stringify(prepStates));
}