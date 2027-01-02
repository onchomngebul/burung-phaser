import { beach } from './backgrounds/beach';
import { city } from './backgrounds/city';
import { forest } from './backgrounds/forest';
import type { Background } from './backgrounds/layer';
import { mountain } from './backgrounds/mountain';
import { space } from './backgrounds/space';

export type CloudColors = { main: number; shade: number };
export type GroundColors = { soil: number; top: number; stone: number; grass?: number }; // no grass = tanpa rumput
export type PipeColors = { body: number; lip: number };

export const DEFAULT_LIVES = 3; // nyawa di awal tiap level

export type Level = {
  name: string;
  target: number; // points to finish the level
  lives?: number; // optional: kosong = pakai DEFAULT_LIVES
  speed: number; // kecepatan pipa dan tanah (px per detik)
  maxPipeHeight: number; // pipa paling tinggi (px), minimal 100
  meteors?: boolean; // optional: kosong = tidak ada meteor
  sky: number;
  background: Background;
  clouds: CloudColors;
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
    sky: 0x70c5ce,
    background: forest,
    clouds: { main: 0xf4fbfd, shade: 0xdceff4 },
    ground: { soil: 0xded895, top: 0x6cbf4b, stone: 0xc4b878, grass: 0x6cbf4b },
    pipes: { body: 0x3f9a4c, lip: 0x4fb05c },
  },
  {
    name: 'Pantai',
    target: 30,
    speed: 170,
    maxPipeHeight: 320,
    sky: 0x8adcee,
    background: beach,
    clouds: { main: 0xffffff, shade: 0xe2f5f9 },
    ground: { soil: 0xecd596, top: 0xf8e9bd, stone: 0xd9bd7a },
    pipes: { body: 0x2f9a8a, lip: 0x43b3a2 },
  },
  {
    name: 'Perkotaan',
    target: 40,
    speed: 190,
    maxPipeHeight: 370,
    sky: 0xb9a9d6,
    background: city,
    clouds: { main: 0xefe6f5, shade: 0xdccfe8 },
    ground: { soil: 0x5a5d6b, top: 0x8b8e9b, stone: 0xe3cf7c },
    pipes: { body: 0xa8603f, lip: 0xc27550 },
  },
  {
    name: 'Gunung',
    target: 50,
    speed: 210,
    maxPipeHeight: 340,
    meteors: true,
    sky: 0x8fbfe0,
    background: mountain,
    clouds: { main: 0xffffff, shade: 0xe3edf5 },
    ground: { soil: 0xa59c92, top: 0xf3f8fb, stone: 0x8d857c, grass: 0x6f9a7c },
    pipes: { body: 0x6a7f8f, lip: 0x8297a6 },
  },
  {
    name: 'Luar Angkasa',
    target: 60,
    speed: 230,
    maxPipeHeight: 370,
    meteors: true,
    sky: 0x232a52,
    background: space,
    clouds: { main: 0x6a62a6, shade: 0x575090 },
    ground: { soil: 0x9a9bb0, top: 0xc3c4d4, stone: 0x80819a },
    pipes: { body: 0x3e9c94, lip: 0x55b8af },
  },
];
