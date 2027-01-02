import * as Phaser from 'phaser';
import { scatter, type Background } from './layer';

const CRATER_PART = 0.14; // lebar kawah dibanding kaki gunung
const LAVA = 0xe8622c;
const LAVA_LIGHT = 0xf7a03c;

// Level 4: gunung berapi, lava, dan pohon hangus.
export const volcano: Background = (width) => {
  const volcanoes = scatter(width, 420, 240, 320);
  const hills = scatter(width, 160, 70, 130);
  const trees = scatter(width, 110, 40, 70);

  return [
    {
      factor: 0.08,
      draw: (g, left) => {
        for (const { x, size } of volcanoes) drawVolcano(g, left + x, size);
      },
    },
    {
      factor: 0.25,
      draw: (g, left) => {
        g.fillStyle(0x46303a);
        for (const { x, size } of hills) {
          g.fillTriangle(left + x - size, 0, left + x + size, 0, left + x, -size);
        }
      },
    },
    {
      factor: 0.6,
      draw: (g, left) => {
        for (const { x, size } of trees) drawBurntTree(g, left + x, size);
      },
    },
  ];
};

function drawVolcano(g: Phaser.GameObjects.Graphics, x: number, height: number) {
  const half = height * 0.85; // setengah lebar kaki gunung
  const crater = half * CRATER_PART;

  // Smoke from the crater: makin ke atas makin besar.
  g.fillStyle(0x5f3f47);
  g.fillCircle(x + 2, -height - 8, crater * 0.7);
  g.fillCircle(x + 14, -height - 32, crater * 0.95);
  g.fillCircle(x + 32, -height - 60, crater * 1.2);

  // Two triangles + kotak miring = gunung dengan puncak rata.
  g.fillStyle(0x5a3a44);
  g.fillTriangle(x - half, 0, x + half, 0, x - crater, -height);
  g.fillTriangle(x + half, 0, x - crater, -height, x + crater, -height);

  // Lava: bibir kawah dan dua aliran ke bawah.
  g.fillStyle(LAVA).fillEllipse(x, -height, crater * 2, 12);
  g.fillTriangle(x - crater * 0.8, -height, x - 2, -height, x - crater * 1.3, -height * 0.55);
  g.fillTriangle(x, -height, x + crater * 0.8, -height, x + crater * 0.9, -height * 0.7);
  g.fillStyle(LAVA_LIGHT).fillEllipse(x, -height, crater * 1.3, 6);
}

// Pohon tanpa daun: satu batang dan dua dahan.
function drawBurntTree(g: Phaser.GameObjects.Graphics, x: number, height: number) {
  g.fillStyle(0x2c2026);
  g.fillTriangle(x - 5, 0, x + 5, 0, x, -height);
  g.fillTriangle(x - 2, -height * 0.35, x - 1, -height * 0.5, x - 18, -height * 0.75);
  g.fillTriangle(x + 2, -height * 0.45, x + 1, -height * 0.6, x + 15, -height * 0.9);
}
