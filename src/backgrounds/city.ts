import * as Phaser from 'phaser';
import { scatter, type Background, type Item } from './layer';

const FAR_SPACING = 60;
const NEAR_SPACING = 105;
const WINDOW_GAP = 18; // jarak antar jendela

// Level 4: gedung di sore hari dan lampu jalan.
export const city: Background = (width) => {
  const farBuildings = scatter(width, FAR_SPACING, 150, 290);
  const nearBuildings = scatter(width, NEAR_SPACING, 90, 200);
  const lamps = scatter(width, 230, 88, 88);

  return [
    {
      factor: 0.1,
      draw: (g, left) => {
        g.fillStyle(0x8484b8);
        for (const { x, size } of farBuildings) g.fillRect(left + x - 32, -size, 64, size);
      },
    },
    {
      factor: 0.35,
      draw: (g, left) => {
        for (const building of nearBuildings) drawBuilding(g, left, building);
      },
    },
    {
      factor: 0.7,
      draw: (g, left) => {
        for (const { x, size } of lamps) drawLamp(g, left + x, size);
      },
    },
  ];
};

function drawBuilding(g: Phaser.GameObjects.Graphics, left: number, { x, size }: Item) {
  const width = 78;
  const buildingLeft = left + x - width / 2;
  g.fillStyle(0x5f5f96).fillRect(buildingLeft, -size, width, size);

  g.fillStyle(0xffe08a, 0.85);
  for (let row = 0; row * WINDOW_GAP < size - 30; row++) {
    for (let column = 0; column < 4; column++) {
      // Some windows are off. Pola ini sama di semua salinan gambar.
      if ((row * 5 + column * 3 + size) % 4 === 0) continue;
      g.fillRect(buildingLeft + 8 + column * WINDOW_GAP, -size + 12 + row * WINDOW_GAP, 8, 9);
    }
  }
}

function drawLamp(g: Phaser.GameObjects.Graphics, x: number, height: number) {
  g.fillStyle(0x3f4058).fillRect(x - 2, -height, 4, height);
  g.fillRect(x - 2, -height, 22, 4);
  g.fillStyle(0xffe08a, 0.3).fillCircle(x + 18, -height + 7, 13); // cahaya
  g.fillStyle(0xfff1b8).fillCircle(x + 18, -height + 7, 5);
}
