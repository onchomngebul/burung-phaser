import { beach } from './backgrounds/beach';
import { city } from './backgrounds/city';
import { forest } from './backgrounds/forest';
import type { Background } from './backgrounds/layer';
import { space } from './backgrounds/space';
import { volcano } from './backgrounds/volcano';

export type CloudColors = { main: number; shade: number };
export type GroundColors = { soil: number; top: number; stone: number; grass?: number }; // no grass = tanpa rumput
export type PipeColors = { body: number; lip: number };

export const DEFAULT_LIVES = 3; // nyawa di awal tiap stage

// Each level has 5 stages: 1-1 sampai 1-5. Tiap stage lebih susah dari sebelumnya.
export const STAGES_PER_LEVEL = 5;
const TARGET_STEP = 2; // target naik segini tiap stage
const SPEED_STEP = 8; // speed naik segini tiap stage (px per detik)

export type Level = {
  name: string;
  target: number; // points to finish stage 1
  lives?: number; // optional: kosong = pakai DEFAULT_LIVES
  speed: number; // kecepatan pipa dan tanah di stage 1 (px per detik)
  maxPipeHeight: number; // pipa paling tinggi (px), minimal 100
  stormChance: number; // peluang awan/asteroid berpetir: 0 = tidak ada, 0.1 = 10%, 1 = semua
  meteors?: boolean; // optional: kosong = tidak ada meteor
  sky: number;
  background: Background;
  clouds?: CloudColors; // optional: kosong = tidak ada awan
  stormClouds?: CloudColors; // optional: warna awan petir, kosong = abu-abu
  asteroids?: boolean; // optional: kosong = tidak ada asteroid
  ground: GroundColors;
  pipes: PipeColors;
};

// All level data is here, mirip ScriptableObject di Unity.
export const LEVELS: Level[] = [
  {
    name: 'Hutan',
    target: 20,
    speed: 150,
    maxPipeHeight: 280,
    stormChance: 0.05,
    sky: 0x70c5ce,
    background: forest,
    clouds: { main: 0xf4fbfd, shade: 0xdceff4 },
    ground: { soil: 0xded895, top: 0x6cbf4b, stone: 0xc4b878, grass: 0x6cbf4b },
    pipes: { body: 0x3f9a4c, lip: 0x4fb05c },
  },
  {
    name: 'Pantai',
    target: 30,
    speed: 190,
    maxPipeHeight: 320,
    stormChance: 0.1,
    sky: 0x8adcee,
    background: beach,
    clouds: { main: 0xffffff, shade: 0xe2f5f9 },
    ground: { soil: 0xecd596, top: 0xf8e9bd, stone: 0xd9bd7a },
    pipes: { body: 0x2f9a8a, lip: 0x43b3a2 },
  },
  {
    name: 'Perkotaan',
    target: 40,
    speed: 230,
    maxPipeHeight: 370,
    stormChance: 0.15,
    sky: 0xb9a9d6,
    background: city,
    clouds: { main: 0xefe6f5, shade: 0xdccfe8 },
    ground: { soil: 0x5a5d6b, top: 0x8b8e9b, stone: 0xe3cf7c },
    pipes: { body: 0xa8603f, lip: 0xc27550 },
  },
  {
    name: 'Gunung Berapi',
    target: 50,
    speed: 270,
    maxPipeHeight: 340,
    stormChance: 0.2,
    meteors: true,
    sky: 0x85504f,
    background: volcano,
    clouds: { main: 0x332930, shade: 0x261e24 },
    stormClouds: { main: 0x473c63, shade: 0x372e4f },
    ground: { soil: 0x3a2f35, top: 0x57464c, stone: 0xd9592b },
    pipes: { body: 0x7d7077, lip: 0x9a8b92 },
  },
  {
    name: 'Luar Angkasa',
    target: 60,
    speed: 310,
    maxPipeHeight: 370,
    stormChance: 0.25,
    meteors: true,
    sky: 0x232a52,
    background: space,
    asteroids: true,
    ground: { soil: 0x9a9bb0, top: 0xc3c4d4, stone: 0x80819a },
    pipes: { body: 0x3e9c94, lip: 0x55b8af },
  },
];

// Target and speed of one stage. Index mulai dari 0.
export function getStage(levelIndex: number, stageIndex: number) {
  const { target, speed } = LEVELS[levelIndex];
  return {
    target: target + stageIndex * TARGET_STEP,
    speed: speed + stageIndex * SPEED_STEP,
  };
}

// 0, 1 -> "1-2"
export function getStageName(levelIndex: number, stageIndex: number) {
  return `${levelIndex + 1}-${stageIndex + 1}`;
}
