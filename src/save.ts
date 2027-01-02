import { LEVELS } from './levels';

const SAVE_KEY = 'buch-bird';

// Best result of one level. hearts = sisa nyawa saat level selesai.
export type LevelRecord = { points: number; hearts: number };

type SaveData = {
  records: LevelRecord[];
  showHitbox: boolean;
  coins: number; // untuk upgrade, terpisah dari skor
};

// localStorage = penyimpanan di browser, mirip PlayerPrefs di Unity.
function load(): SaveData {
  let saved: Partial<SaveData> = {};
  try {
    saved = JSON.parse(localStorage.getItem(SAVE_KEY) ?? '{}');
  } catch {
    // Broken or blocked storage: pakai data kosong.
  }
  return {
    records: LEVELS.map((_, i) => saved.records?.[i] ?? { points: 0, hearts: 0 }),
    showHitbox: saved.showHitbox ?? false,
    coins: saved.coins ?? 0,
  };
}

function store(data: SaveData) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // Storage is blocked: game tetap jalan, hanya tidak tersimpan.
  }
}

export function getRecords() {
  return load().records;
}

// Save only if it is better: poin dulu, lalu sisa nyawa.
export function saveRecord(levelIndex: number, points: number, hearts: number) {
  const data = load();
  const best = data.records[levelIndex];
  const isBetter = points > best.points || (points === best.points && hearts > best.hearts);
  if (!isBetter) return false;
  data.records[levelIndex] = { points, hearts };
  store(data);
  return true;
}

export function clearRecords() {
  store({ ...load(), records: [] });
}

export function getCoins() {
  return load().coins;
}

// Returns the new total.
export function addCoin() {
  const data = load();
  data.coins += 1;
  store(data);
  return data.coins;
}

export function getShowHitbox() {
  return load().showHitbox;
}

export function setShowHitbox(showHitbox: boolean) {
  store({ ...load(), showHitbox });
}
