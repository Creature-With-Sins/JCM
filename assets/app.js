const MODULES = [
    {
        id: 'latihan1',
        title: 'Manajemen Aset Multimedia',
        source: 'Latihan 1',
        category: 'multimedia',
        categoryLabel: 'Multimedia & DB',
        emoji: '🖼️',
        description: 'Upload dan kelola aset gambar atau audio untuk kebutuhan game dan web multimedia.',
        url: 'modules/latihan1.html'
    },
    {
        id: 'latihan2',
        title: 'Random AI Quiz',
        source: 'Latihan 2',
        category: 'game',
        categoryLabel: 'Game',
        emoji: '🧠',
        description: 'Uji wawasan dengan 10 soal acak interaktif dari internet lengkap dengan papan skor.',
        url: 'modules/latihan2.html'
    },
    {
        id: 'latihan3',
        title: 'Network & Server Estimator',
        source: 'Latihan 3',
        category: 'ai',
        categoryLabel: 'AI & Jaringan',
        emoji: '📡',
        description: 'Cek IP DNS, ukur latensi koneksi server, dan estimasi kualitas performa server.',
        url: 'modules/latihan3.html'
    },
    {
        id: 'latihan4',
        title: 'Text-to-Speech Bahasa Indonesia',
        source: 'Latihan 4',
        category: 'ai',
        categoryLabel: 'AI & Jaringan',
        emoji: '🗣️',
        description: 'Ubah teks atau flashcard praktikum menjadi suara Bahasa Indonesia secara otomatis.',
        url: 'modules/latihan4.html'
    },
    {
        id: 'latihan5',
        title: 'Game Vision AI Multi-Target',
        source: 'Latihan 5',
        category: 'game',
        categoryLabel: 'Game',
        emoji: '📸',
        description: 'Unggah foto objek sesuai misi acak dan biarkan model AI MobileNet memvalidasi tebakanmu.',
        url: 'modules/latihan5.html'
    },
    {
        id: 'latihan6',
        title: 'Catur Klasik',
        source: 'Latihan 6',
        category: 'game',
        categoryLabel: 'Game',
        emoji: '♟️',
        description: 'Permainan strategi papan catur 8x8 melawan komputer dengan penanda langkah & skak.',
        url: 'modules/latihan6.html'
    },
    {
        id: 'latihan7',
        title: 'WebAmp Music Player',
        source: 'Latihan 7',
        category: 'multimedia',
        categoryLabel: 'Multimedia & DB',
        emoji: '🎧',
        description: 'Pemutar audio bergaya retro Winamp lengkap dengan visualizer spektrum.',
        url: 'modules/latihan7.html'
    },
    {
        id: 'latihan8',
        title: 'Snake Neon Arcade',
        source: 'Latihan 8',
        category: 'game',
        categoryLabel: 'Game',
        emoji: '🐍',
        description: 'Game ular klasik bergaya arcade modern dengan kontrol responsif dan skor tinggi.',
        url: 'modules/latihan8.html'
    },
    {
        id: 'latihan9',
        title: 'Teka-Teki Silang 25x25',
        source: 'Latihan 9',
        category: 'game',
        categoryLabel: 'Game',
        emoji: '🧩',
        description: 'Asah otak dengan papan teka-teki silang ukuran 25x25 beserta petunjuk mendatar & menurun.',
        url: 'modules/latihan9.html'
    },
    {
        id: 'latihan10',
        title: 'MONOLITH (Tetris)',
        source: 'Latihan 10',
        category: 'game',
        categoryLabel: 'Game',
        emoji: '🧱',
        description: 'Susun balok jatuh secepat mungkin dengan antarmuka obsidian glass yang elegan.',
        url: 'modules/latihan10.html'
    },
    {
        id: 'latihan11',
        title: 'CRUD File Multimedia',
        source: 'Latihan 11',
        category: 'multimedia',
        categoryLabel: 'Multimedia & DB',
        emoji: '🗂️',
        description: 'Kelola daftar file multimedia (gambar, video, audio) lengkap dengan fitur upload, edit, dan hapus.',
        url: 'modules/latihan11.html'
    }
];

let activeCategory = 'all';
let searchQuery = '';

const gridEl = document.getElementById('modules-grid');
const emptyEl = document.getElementById('empty-state');
const lobbyView = document.getElementById('lobby-view');
const stageView = document.getElementById('stage-view');
const footerEl = document.querySelector('.footer');
const frameEl = document.getElementById('module-frame');
const stageTitle = document.getElementById('stage-title');
const stageBadge = document.getElementById('stage-badge');
const stageNewTab = document.getElementById('stage-newtab');
const searchInput = document.getElementById('search-input');

function renderModules() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = MODULES.filter((item) => {
        const matchCat = activeCategory === 'all' || item.category === activeCategory;
        const matchSearch =
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.source.toLowerCase().includes(q);
        return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
        gridEl.innerHTML = '';
        emptyEl.classList.remove('hidden');
        return;
    }

    emptyEl.classList.add('hidden');
    gridEl.innerHTML = filtered
        .map(
            (item) => `
        <article class="game-card">
            <div>
                <div class="card-top">
                    <div class="card-emoji" aria-hidden="true">${item.emoji}</div>
                    <div class="card-meta">
                        <span class="card-tag">${item.categoryLabel}</span>
                        <span class="card-source">${item.source}</span>
                    </div>
                </div>
                <div class="card-body" style="margin-top: 14px;">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </div>
            <button class="btn-play" type="button" onclick="openModule('${item.id}')">
                Buka Modul
            </button>
        </article>
    `
        )
        .join('');
}

function openModule(id) {
    const item = MODULES.find((m) => m.id === id);
    if (!item) return;

    stageTitle.textContent = item.title;
    stageBadge.textContent = item.categoryLabel;
    stageNewTab.href = item.url;
    frameEl.src = item.url;

    lobbyView.classList.add('hidden');
    footerEl.classList.add('hidden');
    stageView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function closeModule(event) {
    if (event) event.preventDefault();
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
    }
    frameEl.src = 'about:blank';
    stageView.classList.add('hidden');
    lobbyView.classList.remove('hidden');
    footerEl.classList.remove('hidden');
}

function toggleFullscreen() {
    const wrap = document.getElementById('stage-frame-wrap');
    if (!document.fullscreenElement) {
        wrap.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen().catch(() => {});
    }
}

document.querySelectorAll('.pill').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.category;
        renderModules();
    });
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderModules();
});

const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('jcm_portal_theme', theme);
}

themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
});

const savedTheme = localStorage.getItem('jcm_portal_theme') || 'dark';
applyTheme(savedTheme);
renderModules();
