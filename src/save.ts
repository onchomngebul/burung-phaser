import { LEVELS, STAGES_PER_LEVEL } from './levels';

const SAVE_KEY = 'buch-bird';

// Best result of one stage. hearts = sisa nyawa saat stage selesai.
export type StageRecord = { points: number; hearts: number };

type SaveData = {
  records: StageRecord[][]; // records[level][stage], array 2 dimensi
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
    records: LEVELS.map((_, i) => readStages(saved.records?.[i])),
    showHitbox: saved.showHitbox ?? false,
    coins: saved.coins ?? 0,
  };
}

// Old saves had one record per level: pakai itu sebagai rekor stage 1.
function readStages(saved: StageRecord[] | StageRecord | undefined) {
  const stages = Array.isArray(saved) ? saved : [saved];
  return Array.from({ length: STAGES_PER_LEVEL }, (_, i) => stages[i] ?? { points: 0, hearts: 0 });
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
export function saveRecord(
  levelIndex: number,
  stageIndex: number,
  points: number,
  hearts: number,
) {
  const data = load();
  const best = data.records[levelIndex][stageIndex];
  const isBetter = points > best.points || (points === best.points && hearts > best.hearts);
  if (!isBetter) return false;
  data.records[levelIndex][stageIndex] = { points, hearts };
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
