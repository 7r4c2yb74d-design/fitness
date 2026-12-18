/* ============================================================
   storage.js — État du jeu MemeWars, persisté en localStorage.
   Volume de données faible (collection, pièces, horodatages) :
   pas besoin d'IndexedDB ici, localStorage suffit largement.
   ============================================================ */

const STATE_KEY = 'memewars-state';

function defaultState() {
  return {
    coins: 0,
    collection: {},        // { cardId: nombrePossede }
    pendingPacks: 1,        // commence avec 1 pack gratuit à ouvrir
    lastTick: Date.now(),    // dernier moment où le stock de packs a été recalculé
    totalPacksOpened: 0,
    openLog: []              // historique des dernières ouvertures (plafonné)
  };
}

function getState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) { const s = defaultState(); setState(s); return s; }
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch (e) {
    const s = defaultState();
    setState(s);
    return s;
  }
}

function setState(state) {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
  return state;
}

function updateState(updates) {
  const next = { ...getState(), ...updates };
  setState(next);
  return next;
}

// Recalcule le stock de packs gratuits en fonction du temps écoulé
// depuis la dernière vérification (1 pack gagné par heure pleine,
// plafonné à PACK_CONFIG.maxStock).
function settlePendingPacks() {
  const state = getState();
  const cfg = APP_DATA.PACK_CONFIG;
  const elapsed = Date.now() - state.lastTick;
  const earned = Math.floor(elapsed / cfg.cooldownMs);
  if (earned <= 0) return state;
  const pendingPacks = Math.min(cfg.maxStock, state.pendingPacks + earned);
  const lastTick = pendingPacks >= cfg.maxStock ? Date.now() : state.lastTick + earned * cfg.cooldownMs;
  return updateState({ pendingPacks, lastTick });
}

function msUntilNextPack() {
  const state = getState();
  const cfg = APP_DATA.PACK_CONFIG;
  if (state.pendingPacks >= cfg.maxStock) return null; // stock plein
  const elapsed = Date.now() - state.lastTick;
  return Math.max(0, cfg.cooldownMs - elapsed);
}

window.Storage = { getState, setState, updateState, settlePendingPacks, msUntilNextPack };
