/* ============================================================
   app.js — MemeWars : logique du jeu, navigation, ouverture de
   packs avec animation, collection, boutique.
   ============================================================ */

const App = {};
let _collectionFilter = 'tous';

// ---------------------------------------------------------------
// UTILITAIRES
// ---------------------------------------------------------------
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function view() { return document.getElementById('view'); }
function setView(html) { view().innerHTML = html; }
function formatMs(ms) {
  const totalSec = Math.ceil(ms / 1000);
  const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function toast(message) {
  const box = document.getElementById('toast');
  const item = document.createElement('div');
  item.className = 'toast-item';
  item.textContent = message;
  box.appendChild(item);
  requestAnimationFrame(() => item.classList.add('show'));
  setTimeout(() => { item.classList.remove('show'); setTimeout(() => item.remove(), 300); }, 2200);
}

function openModal(html) {
  const root = document.getElementById('modal-root');
  root.innerHTML = `<div class="modal-overlay" data-action="close-modal"><div class="modal-box" onclick="event.stopPropagation()">
    <button class="modal-close" onclick="closeModal()" aria-label="Fermer">✕</button>
    ${html}
  </div></div>`;
  root.classList.add('active');
}
function closeModal() {
  document.getElementById('modal-root').classList.remove('active');
  document.getElementById('modal-root').innerHTML = '';
}

// ---------------------------------------------------------------
// NAVIGATION
// ---------------------------------------------------------------
const NAV_ITEMS = [
  { key: 'home', label: 'Accueil', icon: '🎁' },
  { key: 'collection', label: 'Collection', icon: '📖' },
  { key: 'shop', label: 'Boutique', icon: '🪙' }
];

function renderNav(active) {
  const sidebar = document.getElementById('sidebar-nav');
  sidebar.innerHTML = NAV_ITEMS.map(it => `
    <button class="nav-item ${it.key === active ? 'active' : ''}" data-action="nav" data-page="${it.key}">
      <span class="nav-icon">${it.icon}</span><span class="nav-label">${it.label}</span>
    </button>`).join('');
  const bottom = document.getElementById('bottom-nav');
  bottom.innerHTML = NAV_ITEMS.map(it => `
    <button class="bottom-nav-item ${it.key === active ? 'active' : ''}" data-action="nav" data-page="${it.key}">
      <span class="nav-icon">${it.icon}</span><span class="nav-label">${it.label}</span>
    </button>`).join('');
  document.getElementById('page-title').textContent = NAV_ITEMS.find(it => it.key === active)?.label || '';
}

let _tickInterval = null;
function goTo(page) {
  renderNav(page);
  const renderers = { home: renderHome, collection: renderCollection, shop: renderShop };
  renderers[page]();
  if (_tickInterval) clearInterval(_tickInterval);
  _tickInterval = setInterval(() => { if (page === 'home') renderHomeStatsOnly(); }, 1000);
}
App.goTo = goTo;

function headerStatsHtml() {
  const state = Storage.getState();
  const total = APP_DATA.CARDS.length;
  const owned = Object.keys(state.collection).length;
  return `
    <div class="stat-grid">
      <div class="stat-card accent-coins"><div class="stat-label">MemeCoins</div><div class="stat-value">${state.coins} <span class="unit">🪙</span></div></div>
      <div class="stat-card accent-collection"><div class="stat-label">Collection</div><div class="stat-value">${owned}<span class="unit">/${total}</span></div></div>
      <div class="stat-card accent-packs"><div class="stat-label">Packs ouverts</div><div class="stat-value">${state.totalPacksOpened}</div></div>
    </div>`;
}

// ---------------------------------------------------------------
// PAGE : ACCUEIL (ouverture de packs gratuits)
// ---------------------------------------------------------------
function renderHome() {
  Storage.settlePendingPacks();
  const state = Storage.getState();
  const cfg = APP_DATA.PACK_CONFIG;
  const msLeft = Storage.msUntilNextPack();

  setView(`
    ${cardCarouselHtml()}
    <div class="hero-greeting">
      <h2>Ouvre tes packs 🎁</h2>
      <p class="muted">Un pack gratuit de ${cfg.cardsPerPack} cartes toutes les heures. Plus un meme est connu, plus sa carte est rare.</p>
    </div>
    ${installBannerHtml()}
    ${headerStatsHtml()}
    <div class="card pack-card">
      <div class="pack-stock">
        ${Array.from({ length: cfg.maxStock }, (_, i) => `<div class="pack-icon ${i < state.pendingPacks ? 'filled' : ''}">🎁</div>`).join('')}
      </div>
      <div class="pack-stock-label">${state.pendingPacks} / ${cfg.maxStock} packs en stock</div>
      <div id="pack-timer" class="muted small">${msLeft === null ? 'Stock plein' : 'Prochain pack dans ' + formatMs(msLeft)}</div>
      <button class="btn btn-primary btn-lg" data-action="open-free-pack" ${state.pendingPacks <= 0 ? 'disabled' : ''}>Ouvrir un pack</button>
      <div class="dev-pack-row">
        <button class="btn btn-xs btn-ghost" data-action="dev-test-pack">🧪 Pack de test (illimité, à retirer avant lancement réel)</button>
      </div>
    </div>
    <div class="card">
      <h3>Dernières cartes obtenues</h3>
      <div class="recent-cards">
        ${(state.openLog[0]?.cardIds || []).map(id => cardMiniHtml(APP_DATA.getCardById(id))).join('') || '<p class="muted">Ouvre ton premier pack pour commencer ta collection.</p>'}
      </div>
    </div>
  `);
}

function renderHomeStatsOnly() {
  Storage.settlePendingPacks();
  const state = Storage.getState();
  const cfg = APP_DATA.PACK_CONFIG;
  const msLeft = Storage.msUntilNextPack();
  const timerEl = document.getElementById('pack-timer');
  if (!timerEl) return;
  timerEl.textContent = msLeft === null ? 'Stock plein' : 'Prochain pack dans ' + formatMs(msLeft);
  const btn = document.querySelector('[data-action="open-free-pack"]');
  if (btn) btn.disabled = state.pendingPacks <= 0;
  document.querySelectorAll('.pack-icon').forEach((el, i) => el.classList.toggle('filled', i < state.pendingPacks));
  const stockLabel = document.querySelector('.pack-stock-label');
  if (stockLabel) stockLabel.textContent = `${state.pendingPacks} / ${cfg.maxStock} packs en stock`;
}

// ---------------------------------------------------------------
// BANDEAU "INSTALLER SUR MON TÉLÉPHONE" (iPhone / Android)
// ---------------------------------------------------------------
function isStandaloneApp() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function detectOS() {
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/.test(ua)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'desktop';
}
function installBannerHtml() {
  if (isStandaloneApp()) return '';
  if (localStorage.getItem('memewars-install-dismissed')) return '';
  const os = detectOS();
  const stepsIos = [
    'Ouvre ce site dans <strong>Safari</strong> (pas Chrome, ça ne marche que dans Safari sur iPhone)',
    'Appuie sur l\'icône <strong>Partager</strong> (le carré avec une flèche vers le haut, en bas de l\'écran)',
    'Fais défiler la liste et appuie sur <strong>« Sur l\'écran d\'accueil »</strong>',
    'Appuie sur <strong>Ajouter</strong> en haut à droite'
  ];
  const stepsAndroid = [
    'Ouvre ce site dans <strong>Chrome</strong>',
    'Appuie sur le menu <strong>⋮</strong> (trois points) en haut à droite',
    'Appuie sur <strong>« Installer l\'application »</strong> ou <strong>« Ajouter à l\'écran d\'accueil »</strong>',
    'Confirme en appuyant sur <strong>Installer</strong> / <strong>Ajouter</strong>'
  ];
  const steps = os === 'android' ? stepsAndroid : stepsIos; // iOS par défaut sur desktop (les deux restent visibles via les onglets)
  return `
    <div class="card install-banner">
      <div class="install-banner-header">
        <h3>📱 Installer MemeWars sur ton téléphone</h3>
        <button class="btn btn-sm btn-ghost" data-action="dismiss-install">Masquer</button>
      </div>
      <div class="install-tabs">
        <button class="btn btn-sm ${os !== 'android' ? 'btn-primary' : 'btn-ghost'}" data-action="install-tab" data-os="ios">iPhone</button>
        <button class="btn btn-sm ${os === 'android' ? 'btn-primary' : 'btn-ghost'}" data-action="install-tab" data-os="android">Android</button>
      </div>
      <ol class="install-steps" id="install-steps">
        ${steps.map(s => `<li>${s}</li>`).join('')}
      </ol>
    </div>`;
}
App.dismissInstallBanner = () => {
  localStorage.setItem('memewars-install-dismissed', '1');
  document.querySelector('.install-banner')?.remove();
};
App.showInstallTab = (os) => {
  const stepsIos = [
    'Ouvre ce site dans <strong>Safari</strong> (pas Chrome, ça ne marche que dans Safari sur iPhone)',
    'Appuie sur l\'icône <strong>Partager</strong> (le carré avec une flèche vers le haut, en bas de l\'écran)',
    'Fais défiler la liste et appuie sur <strong>« Sur l\'écran d\'accueil »</strong>',
    'Appuie sur <strong>Ajouter</strong> en haut à droite'
  ];
  const stepsAndroid = [
    'Ouvre ce site dans <strong>Chrome</strong>',
    'Appuie sur le menu <strong>⋮</strong> (trois points) en haut à droite',
    'Appuie sur <strong>« Installer l\'application »</strong> ou <strong>« Ajouter à l\'écran d\'accueil »</strong>',
    'Confirme en appuyant sur <strong>Installer</strong> / <strong>Ajouter</strong>'
  ];
  const el = document.getElementById('install-steps');
  if (el) el.innerHTML = (os === 'android' ? stepsAndroid : stepsIos).map(s => `<li>${s}</li>`).join('');
  document.querySelectorAll('[data-action="install-tab"]').forEach(btn => {
    btn.classList.toggle('btn-primary', btn.dataset.os === os);
    btn.classList.toggle('btn-ghost', btn.dataset.os !== os);
  });
};

function cardMiniHtml(card) {
  if (!card) return '';
  const color = APP_DATA.RARITY_CONFIG[card.rarete].couleur;
  return `<div class="card-mini" style="border-color:${color}" data-action="open-card" data-id="${card.id}">
    <div class="card-mini-name">${escapeHtml(card.nom)}</div>
    <div class="card-mini-rarity" style="color:${color}">${APP_DATA.RARITY_CONFIG[card.rarete].label}</div>
  </div>`;
}

// ---------------------------------------------------------------
// LOGIQUE DE TIRAGE
// ---------------------------------------------------------------
function standardWeights() {
  const w = {};
  APP_DATA.RARITY_ORDER.forEach(t => w[t] = APP_DATA.RARITY_CONFIG[t].poids);
  return w;
}
function weightedDrawTier(weights) {
  const tiers = APP_DATA.RARITY_ORDER;
  const total = tiers.reduce((s, t) => s + (weights[t] || 0), 0);
  let r = Math.random() * total;
  for (const t of tiers) {
    if (r < weights[t]) return t;
    r -= weights[t];
  }
  return tiers[0];
}
function drawCard(weights) {
  const tier = weightedDrawTier(weights);
  const pool = APP_DATA.getCardsByRarity(tier);
  return pool[Math.floor(Math.random() * pool.length)];
}
function openPackWithWeights(weights) {
  const state = Storage.getState();
  const collection = { ...state.collection };
  let coinsEarned = 0;
  const drawn = [];
  for (let i = 0; i < APP_DATA.PACK_CONFIG.cardsPerPack; i++) drawn.push(drawCard(weights));
  const results = drawn.map(card => {
    const owned = collection[card.id] || 0;
    const isNew = owned === 0;
    collection[card.id] = owned + 1;
    if (!isNew) coinsEarned += APP_DATA.RARITY_CONFIG[card.rarete].coinsDoublon;
    return { card, isNew };
  });
  Storage.updateState({
    collection, coins: state.coins + coinsEarned,
    totalPacksOpened: state.totalPacksOpened + 1,
    openLog: [{ ts: Date.now(), cardIds: drawn.map(c => c.id) }, ...state.openLog].slice(0, 20)
  });
  return { results, coinsEarned };
}

App.openFreePack = () => {
  Storage.settlePendingPacks();
  const state = Storage.getState();
  if (state.pendingPacks <= 0) { toast('Pas encore de pack disponible, reviens plus tard.'); return; }
  Storage.updateState({ pendingPacks: state.pendingPacks - 1 });
  const { results, coinsEarned } = openPackWithWeights(standardWeights());
  renderPackReveal(results, coinsEarned);
  renderHome();
};

App.buyInstantPack = () => {
  const cost = APP_DATA.PACK_CONFIG.instantPackCost;
  const state = Storage.getState();
  if (state.coins < cost) { toast(`Il te faut ${cost} 🪙 pour ouvrir un pack immédiat.`); return; }
  Storage.updateState({ coins: state.coins - cost });
  const { results, coinsEarned } = openPackWithWeights(standardWeights());
  renderPackReveal(results, coinsEarned);
  renderShop();
};

App.buyRarePack = () => {
  const cost = APP_DATA.PACK_CONFIG.rarePackCost;
  const state = Storage.getState();
  if (state.coins < cost) { toast(`Il te faut ${cost} 🪙 pour un pack rare.`); return; }
  Storage.updateState({ coins: state.coins - cost });
  const { results, coinsEarned } = openPackWithWeights(APP_DATA.PACK_CONFIG.rarePackWeights);
  renderPackReveal(results, coinsEarned);
  renderShop();
};

// Pack illimité pour tester sans attendre/dépenser de MemeCoins.
// Ne touche ni au stock de packs ni aux pièces. À retirer avant un vrai lancement public.
App.devTestPack = () => {
  const { results, coinsEarned } = openPackWithWeights(standardWeights());
  renderPackReveal(results, coinsEarned);
  renderHome();
};

// ---------------------------------------------------------------
// ANIMATION DE RÉVÉLATION DES CARTES
// ---------------------------------------------------------------
function renderPackReveal(results, coinsEarned) {
  openModal(`
    <h3 style="text-align:center">Ouverture du pack</h3>
    <div class="pack-reveal">
      ${results.map((r, i) => `
        <div class="flip-card" id="flip-${i}">
          <div class="flip-card-inner">
            <div class="flip-card-face flip-card-hidden">🂠</div>
            <div class="flip-card-face flip-card-revealed">${cardFaceHtml(r.card, r.isNew)}</div>
          </div>
        </div>`).join('')}
    </div>
    <div id="pack-reveal-summary" class="pack-reveal-summary" style="display:none">
      <p>${results.filter(r => r.isNew).length} nouvelle(s) carte(s) découverte(s) !${coinsEarned > 0 ? ` +${coinsEarned} 🪙 (doublons convertis)` : ''}</p>
      <button class="btn btn-primary" onclick="closeModal()">Continuer</button>
    </div>
  `);
  results.forEach((r, i) => {
    setTimeout(() => {
      const el = document.getElementById('flip-' + i);
      if (el) el.classList.add('flipped');
      if (i === results.length - 1) {
        setTimeout(() => {
          const s = document.getElementById('pack-reveal-summary');
          if (s) s.style.display = 'block';
        }, 700);
      }
    }, i * 450 + 300);
  });
}

// Rendu unifié d'une carte meme (pack reveal, collection, carrousel).
// opts: { isNew, count, locked, clickable, compact }
function memeCardHtml(card, opts = {}) {
  const cfg = APP_DATA.RARITY_CONFIG[card.rarete];
  const locked = !!opts.locked;
  const classes = ['meme-card', `rarity-${card.rarete}`, opts.compact ? 'meme-card-compact' : '', locked ? 'meme-card-locked' : '', opts.clickable ? 'clickable' : ''].filter(Boolean).join(' ');
  const bg = locked
    ? `${cfg.couleur}10`
    : `linear-gradient(165deg, ${cfg.couleur}24, ${cfg.couleur}3a)`;
  const attrs = opts.clickable ? `data-action="open-card" data-id="${card.id}"` : '';
  if (locked) {
    return `<div class="${classes}" style="background:${bg}">
      <div class="meme-card-badge" style="background:${cfg.couleur}60">${cfg.lettre}</div>
      <div class="card-art-placeholder locked">?</div>
      <div class="meme-card-name muted">Carte non découverte</div>
    </div>`;
  }
  const stats = APP_DATA.getCardStats(card);
  return `<div class="${classes}" style="background:${bg}" ${attrs}>
    <div class="meme-card-badge" style="background:${cfg.couleur}">${cfg.lettre}</div>
    ${opts.isNew ? '<div class="meme-card-new">NOUVEAU</div>' : ''}
    ${opts.count ? `<div class="meme-card-count">×${opts.count}</div>` : ''}
    <div class="meme-card-art">${card.imageUrl ? `<img src="${escapeHtml(card.imageUrl)}" alt="${escapeHtml(card.nom)}">` : placeholderArt(card)}</div>
    <div class="meme-card-name">${escapeHtml(card.nom)}</div>
    <div class="meme-card-flag">${card.pays} · ${card.annee}</div>
    <div class="meme-card-stats">
      <span class="stat">🔥 ${stats.viralite}</span>
      <span class="stat">👁️ ${stats.reconnaissance}</span>
    </div>
  </div>`;
}
function cardFaceHtml(card, isNew) { return memeCardHtml(card, { isNew }); }
function placeholderArt(card) {
  const initials = card.nom.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  return `<div class="card-art-placeholder" style="color:${APP_DATA.RARITY_CONFIG[card.rarete].couleur}">${initials}</div>`;
}

// Carrousel décoratif de cartes qui défile en continu sur l'accueil.
function cardCarouselHtml() {
  const sample = APP_DATA.CARDS.filter((_, i) => i % 3 === 0); // un aperçu varié, pas les 51
  const doubled = [...sample, ...sample]; // doublé pour une boucle de défilement sans coupure
  return `
    <div class="card-carousel">
      <div class="card-carousel-track">
        ${doubled.map(card => memeCardHtml(card, { compact: true, clickable: false })).join('')}
      </div>
    </div>`;
}

// ---------------------------------------------------------------
// PAGE : COLLECTION
// ---------------------------------------------------------------
function renderCollection() {
  const state = Storage.getState();
  const total = APP_DATA.CARDS.length;
  const owned = Object.keys(state.collection).length;
  const filters = ['tous', ...APP_DATA.RARITY_ORDER];
  const labelFor = (f) => f === 'tous' ? 'Tous' : APP_DATA.RARITY_CONFIG[f].label;
  const cards = APP_DATA.CARDS.filter(c => _collectionFilter === 'tous' || c.rarete === _collectionFilter);

  setView(`
    ${headerStatsHtml()}
    <div class="card">
      <div class="collection-progress">
        <div class="muted small">${owned} / ${total} cartes découvertes</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(owned / total * 100)}%"></div></div>
      </div>
      <div class="filter-row">
        ${filters.map(f => `<button class="btn btn-sm ${f === _collectionFilter ? 'btn-primary' : 'btn-ghost'}" data-action="filter-rarity" data-filter="${f}">${labelFor(f)}</button>`).join('')}
      </div>
    </div>
    <div class="collection-grid">
      ${cards.map(card => {
        const count = state.collection[card.id] || 0;
        return memeCardHtml(card, { locked: count === 0, count, clickable: count > 0 });
      }).join('')}
    </div>
  `);
}
App.filterRarity = (f) => { _collectionFilter = f; renderCollection(); };

App.openCard = (id) => {
  const card = APP_DATA.getCardById(id);
  if (!card) return;
  const state = Storage.getState();
  const count = state.collection[id] || 0;
  if (count === 0) return;
  const cfg = APP_DATA.RARITY_CONFIG[card.rarete];
  openModal(`
    <div class="card-detail">
      <div class="meme-card-art" style="margin:0 auto 14px;max-width:220px">${card.imageUrl ? `<img src="${escapeHtml(card.imageUrl)}" alt="${escapeHtml(card.nom)}">` : placeholderArt(card)}</div>
      <h2 style="text-align:center">${escapeHtml(card.nom)}</h2>
      <div class="muted" style="text-align:center">${card.pays} · ${card.annee} · <span style="color:${cfg.couleur}">${cfg.label}</span> · possédée ×${count}</div>
      <p style="margin-top:14px"><strong>${escapeHtml(card.langue)} :</strong> « ${escapeHtml(card.texte)} »<br><span class="muted">(${escapeHtml(card.traduction)})</span></p>
      <p class="muted">${escapeHtml(card.description)}</p>
      ${card.credit ? `<p class="muted small" style="text-align:center">${escapeHtml(card.credit)}, via Wikimedia Commons</p>` : ''}
    </div>
  `);
};

// ---------------------------------------------------------------
// PAGE : BOUTIQUE
// ---------------------------------------------------------------
function renderShop() {
  const cfg = APP_DATA.PACK_CONFIG;
  const rc = APP_DATA.RARITY_CONFIG;
  setView(`
    ${headerStatsHtml()}
    <div class="card">
      <h3>Pack immédiat</h3>
      <p class="muted">Ignore le minuteur et ouvre un pack standard tout de suite.</p>
      <p class="muted small">Chances : ${APP_DATA.RARITY_ORDER.map(t => `${rc[t].label} ${rc[t].poids}%`).join(' · ')}</p>
      <button class="btn btn-primary" data-action="buy-instant-pack">Acheter (${cfg.instantPackCost} 🪙)</button>
    </div>
    <div class="card accent-rare-pack">
      <h3>Pack rare ✨</h3>
      <p class="muted">Un pack aux probabilités améliorées pour les cartes épiques et légendaires.</p>
      <p class="muted small">Chances : ${APP_DATA.RARITY_ORDER.map(t => `${rc[t].label} ${cfg.rarePackWeights[t]}%`).join(' · ')}</p>
      <button class="btn btn-primary" data-action="buy-rare-pack">Acheter (${cfg.rarePackCost} 🪙)</button>
    </div>
    <div class="card">
      <h3>Comment gagner des MemeCoins ?</h3>
      <ul class="mini-list">
        <li>Un pack gratuit toutes les heures (jusqu'à ${cfg.maxStock} en stock)</li>
        <li>Chaque doublon obtenu en ouvrant un pack convertit la carte en MemeCoins</li>
        <li>Plus la carte en double est rare, plus elle rapporte : ${APP_DATA.RARITY_ORDER.map(t => `${rc[t].label} +${rc[t].coinsDoublon} 🪙`).join(' · ')}</li>
      </ul>
    </div>
  `);
}

// ---------------------------------------------------------------
// DÉLÉGATION D'ÉVÉNEMENTS
// ---------------------------------------------------------------
document.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  switch (action) {
    case 'nav': goTo(target.dataset.page); break;
    case 'close-modal': closeModal(); break;
    case 'open-free-pack': App.openFreePack(); break;
    case 'buy-instant-pack': App.buyInstantPack(); break;
    case 'buy-rare-pack': App.buyRarePack(); break;
    case 'dev-test-pack': App.devTestPack(); break;
    case 'filter-rarity': App.filterRarity(target.dataset.filter); break;
    case 'open-card': App.openCard(target.dataset.id); break;
    case 'dismiss-install': App.dismissInstallBanner(); break;
    case 'install-tab': App.showInstallTab(target.dataset.os); break;
  }
});

// ---------------------------------------------------------------
// INITIALISATION
// ---------------------------------------------------------------
function renderFairyLights() {
  const el = document.getElementById('fairy-lights');
  if (!el) return;
  const colors = ['#ff5a5f', '#ffd24c', '#4fd6a8', '#4f8cff', '#ff6bc1'];
  const count = 30;
  el.innerHTML = Array.from({ length: count }, (_, i) =>
    `<span class="bulb" style="--bulb-color:${colors[i % colors.length]};animation-delay:${(i % 6) * 0.3}s"></span>`
  ).join('');
}

function initApp() {
  Storage.settlePendingPacks();
  renderFairyLights();
  goTo('home');
}
document.addEventListener('DOMContentLoaded', initApp);
