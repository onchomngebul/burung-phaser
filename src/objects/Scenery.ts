import * as Phaser from 'phaser';

// Kecepatan tiap lapisan dibanding tanah. Makin kecil = terasa makin jauh.
const FOREST_FACTOR = 0.12;
const TREES_FACTOR = 0.4;
const BUSHES_FACTOR = 0.65;

// Jarak rata-rata antar gambar (px).
const FOREST_SPACING = 24;
const TREES_SPACING = 95;
const BUSHES_SPACING = 80;

type Item = { x: number; size: number };

// Sebar gambar sepanjang layar, posisi dan ukurannya sedikit acak.
export function scatter(width: number, spacing: number, minSize: number, maxSize: number): Item[] {
  const count = Math.ceil(width / spacing);
  const gap = width / count;
  return Array.from({ length: count }, (_, i) => ({
    x: (i + Phaser.Math.FloatBetween(0.3, 0.7)) * gap,
    size: Phaser.Math.Between(minSize, maxSize),
  }));
}

type Layer = { shape: Phaser.GameObjects.Graphics; speed: number };

// Hiasan latar: hutan, pohon, semak. Tanpa physics, jadi tidak bisa ditabrak.
export class Scenery {
  private layers: Layer[];
  private width: number;

  constructor(
    private scene: Phaser.Scene,
    private groundTop: number,
    groundSpeed: number,
  ) {
    this.width = scene.scale.width;

    // Posisi diacak sekali, supaya semua salinan gambarnya sama.
    const pines = scatter(this.width, FOREST_SPACING, 135, 175);
    const trees = scatter(this.width, TREES_SPACING, 80, 130);
    const bushes = scatter(this.width, BUSHES_SPACING, 38, 64);

    // Urutan = jauh ke dekat.
    this.layers = [
      this.createLayer(groundSpeed * FOREST_FACTOR, (g, left) => this.drawForest(g, left, pines)),
      this.createLayer(groundSpeed * TREES_FACTOR, (g, left) => this.drawTrees(g, left, trees)),
      this.createLayer(groundSpeed * BUSHES_FACTOR, (g, left) => this.drawBushes(g, left, bushes)),
    ];
  }

  // Tiap lapisan digeser dengan kecepatannya sendiri, lalu looping.
  update(delta: number) {
    for (const layer of this.layers) {
      layer.shape.x = (layer.shape.x + layer.speed * (delta / 1000)) % this.width;
    }
  }

  private createLayer(
    speed: number,
    draw: (g: Phaser.GameObjects.Graphics, left: number) => void,
  ): Layer {
    const shape = this.scene.add.graphics({ x: 0, y: this.groundTop });
    // Tiga salinan supaya gambar di tepi layar tidak terpotong saat looping.
    for (const left of [-this.width, 0, this.width]) draw(shape, left);
    return { shape, speed };
  }

  // y = 0 adalah permukaan tanah, minus = ke atas.
  private drawForest(g: Phaser.GameObjects.Graphics, left: number, items: Item[]) {
    g.fillStyle(0x8fcbc4);
    g.fillRect(left, -100, this.width, 100);
    for (const { x, size } of items) {
      g.fillTriangle(left + x - 20, -95, left + x + 20, -95, left + x, -size);
    }
  }

  private drawTrees(g: Phaser.GameObjects.Graphics, left: number, items: Item[]) {
    for (const { x, size } of items) {
      g.fillStyle(0x8a9a86).fillRect(left + x - 4, -size + 20, 8, size - 20);
      g.fillStyle(0x6fb5a0).fillEllipse(left + x, -size, 52, 66);
    }
  }

  private drawBushes(g: Phaser.GameObjects.Graphics, left: number, items: Item[]) {
    g.fillStyle(0x5aa586);
    for (const { x, size } of items) {
      g.fillEllipse(left + x, 0, size, size * 0.8);
      g.fillEllipse(left + x + size * 0.4, 0, size * 0.8, size * 0.5);
    }
  }
}
