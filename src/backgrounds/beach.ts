import * as Phaser from 'phaser';
import { scatter, type Background } from './layer';

const SEA_HEIGHT = 120;

// Level 3: matahari, laut, perahu, pohon kelapa, payung pantai.
export const beach: Background = (width) => {
  const islands = scatter(width, 420, 120, 200);
  const boats = scatter(width, 330, 26, 40);
  const waves = scatter(width, 60, 24, 50);
  const palms = scatter(width, 210, 120, 170);
  const umbrellas = scatter(width, 300, 44, 56);

  return [
    {
      factor: 0.03,
      draw: (g, left) => {
        g.fillStyle(0xfff3b8, 0.5).fillCircle(left + width * 0.75, -400, 50);
        g.fillStyle(0xffe477).fillCircle(left + width * 0.75, -400, 38);
      },
    },
    {
      factor: 0.08,
      draw: (g, left) => {
        g.fillStyle(0x86bfae);
        for (const { x, size } of islands) g.fillEllipse(left + x, -SEA_HEIGHT, size, 56);
        g.fillStyle(0x4fb3d1).fillRect(left, -SEA_HEIGHT, width, SEA_HEIGHT);
      },
    },
    {
      factor: 0.2,
      draw: (g, left) => {
        g.fillStyle(0x8fd3e6);
        waves.forEach(({ x, size }, i) => {
          g.fillRoundedRect(left + x - size / 2, -95 + (i % 4) * 22, size, 4, 2);
        });
        for (const { x, size } of boats) drawBoat(g, left + x, size);
      },
    },
    {
      factor: 0.45,
      draw: (g, left) => {
        for (const { x, size } of palms) drawPalm(g, left + x, size);
      },
    },
    {
      factor: 0.7,
      draw: (g, left) => {
        for (const { x, size } of umbrellas) drawUmbrella(g, left + x, size);
      },
    },
  ];
};

function drawBoat(g: Phaser.GameObjects.Graphics, x: number, size: number) {
  const y = -SEA_HEIGHT + 14;
  g.fillStyle(0xfafafa).fillTriangle(x, y, x, y - size, x + size * 0.6, y); // layar
  g.fillStyle(0x9a6b4f).fillRoundedRect(x - size * 0.5, y, size * 1.2, 7, 3); // badan perahu
}

function drawPalm(g: Phaser.GameObjects.Graphics, x: number, height: number) {
  const topX = x + 18; // batang sedikit miring
  g.fillStyle(0xb39468);
  g.fillTriangle(x - 6, 0, x + 6, 0, topX + 3, -height);
  g.fillTriangle(x - 6, 0, topX + 3, -height, topX - 3, -height);

  // Leaves: ujung tiap daun, dihitung dari puncak batang.
  g.fillStyle(0x58ab82);
  const leaves = [
    [-52, 14],
    [-44, -14],
    [-14, -34],
    [22, -32],
    [48, -10],
    [50, 18],
  ];
  for (const [dx, dy] of leaves) {
    g.fillTriangle(topX - 5, -height - 5, topX + 5, -height + 6, topX + dx, -height + dy);
  }
}

function drawUmbrella(g: Phaser.GameObjects.Graphics, x: number, size: number) {
  g.fillStyle(0xe9eef0).fillRect(x - 2, -size, 4, size); // tiang
  // Three parts: pinggir, tengah, pinggir.
  g.fillStyle(0xef8a7a).fillTriangle(x - size * 0.7, -size + 8, x + size * 0.7, -size + 8, x, -size - 18);
  g.fillStyle(0xfdf3e3).fillTriangle(x - size * 0.25, -size + 8, x + size * 0.25, -size + 8, x, -size - 18);
}
