import * as Phaser from 'phaser';

// Kecepatan tiap lapisan dibanding tanah. Makin kecil = terasa makin jauh.
const FOREST_FACTOR = 0.12;
const TREES_FACTOR = 0.4;
const BUSHES_FACTOR = 0.65;

// Posisi pohon dan semak dalam satu lebar layar.
const TREES = [
  { x: 30, height: 95 },
  { x: 120, height: 125 },
  { x: 205, height: 85 },
  { x: 300, height: 110 },
];
const BUSHES = [
  { x: 15, size: 46 },
  { x: 90, size: 62 },
  { x: 170, size: 40 },
  { x: 245, size: 56 },
  { x: 320, size: 44 },
];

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

    // Urutan = jauh ke dekat.
    this.layers = [
      this.createLayer(groundSpeed * FOREST_FACTOR, (g, left) => this.drawForest(g, left)),
      this.createLayer(groundSpeed * TREES_FACTOR, (g, left) => this.drawTrees(g, left)),
      this.createLayer(groundSpeed * BUSHES_FACTOR, (g, left) => this.drawBushes(g, left)),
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
  private drawForest(g: Phaser.GameObjects.Graphics, left: number) {
    g.fillStyle(0x8fcbc4);
    g.fillRect(left, -100, this.width, 100);
    for (let i = 0; i < 15; i++) {
      const x = left + i * 24;
      const height = 140 + ((i * 2) % 5) * 9;
      g.fillTriangle(x - 18, -95, x + 18, -95, x, -height);
    }
  }

  private drawTrees(g: Phaser.GameObjects.Graphics, left: number) {
    for (const { x, height } of TREES) {
      g.fillStyle(0x8a9a86).fillRect(left + x - 4, -height + 20, 8, height - 20);
      g.fillStyle(0x6fb5a0).fillEllipse(left + x, -height, 52, 66);
    }
  }

  private drawBushes(g: Phaser.GameObjects.Graphics, left: number) {
    g.fillStyle(0x5aa586);
    for (const { x, size } of BUSHES) {
      g.fillEllipse(left + x, 0, size, size * 0.8);
      g.fillEllipse(left + x + size * 0.4, 0, size * 0.8, size * 0.5);
    }
  }
}
