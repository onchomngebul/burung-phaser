import * as Phaser from 'phaser';
import { scatter, type Background } from './layer';

const SNOW_PART = 0.28; // bagian puncak yang tertutup salju

// Level 2: gunung bersalju dan pohon cemara.
export const mountain: Background = (width) => {
  const farPeaks = scatter(width, 190, 220, 310);
  const nearPeaks = scatter(width, 150, 110, 180);
  const pines = scatter(width, 70, 45, 80);

  return [
    {
      factor: 0.08,
      draw: (g, left) => {
        for (const { x, size } of farPeaks) drawPeak(g, left + x, size, 0xa3bdd4);
      },
    },
    {
      factor: 0.25,
      draw: (g, left) => {
        for (const { x, size } of nearPeaks) drawPeak(g, left + x, size, 0x7f9db8);
      },
    },
    {
      factor: 0.6,
      draw: (g, left) => {
        g.fillStyle(0x5f8f8a);
        for (const { x, size } of pines) {
          // Two triangles = satu pohon cemara.
          g.fillTriangle(left + x - 18, 0, left + x + 18, 0, left + x, -size * 0.75);
          g.fillTriangle(left + x - 13, -size * 0.4, left + x + 13, -size * 0.4, left + x, -size);
        }
      },
    },
  ];
};

function drawPeak(g: Phaser.GameObjects.Graphics, x: number, height: number, color: number) {
  const half = height * 0.75; // setengah lebar kaki gunung
  g.fillStyle(color).fillTriangle(x - half, 0, x + half, 0, x, -height);

  // Snow cap: segitiga kecil dengan kemiringan yang sama.
  const snowHalf = half * SNOW_PART;
  const snowY = -height * (1 - SNOW_PART);
  g.fillStyle(0xf3f8fb).fillTriangle(x - snowHalf, snowY, x + snowHalf, snowY, x, -height);
}
