import * as Phaser from 'phaser';
import { scatter } from '../backgrounds/layer';
import type { GroundColors } from '../levels';

const TUFT_SPACING = 58; // jarak rata-rata rumpun rumput (px)
const STONE_SPACING = 120;

// Tanah: collider-nya diam, yang bergerak cuma gambar hiasannya.
export class Ground extends Phaser.GameObjects.Rectangle {
  private decoration: Phaser.GameObjects.Graphics;
  private tufts;
  private stones;

  constructor(
    scene: Phaser.Scene,
    top: number,
    private speed: number,
    private colors: GroundColors,
  ) {
    const width = scene.scale.width;
    const height = scene.scale.height - top;
    super(scene, width / 2, top + height / 2, width, height, colors.soil);
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // true = static body

    this.tufts = scatter(width, TUFT_SPACING, 8, 13);
    this.stones = scatter(width, STONE_SPACING, 9, 12);

    // Gambar dua salinan berdampingan supaya sambungannya tidak kelihatan.
    this.decoration = scene.add.graphics({ x: 0, y: top });
    this.drawDecoration(0, width);
    this.drawDecoration(width, width);
  }

  // Geser hiasan; setelah satu lebar layar, kembali ke awal (looping).
  update(delta: number) {
    this.decoration.x = (this.decoration.x + this.speed * (delta / 1000)) % this.width;
  }

  private drawDecoration(left: number, width: number) {
    const g = this.decoration;
    const { top, stone, grass } = this.colors;
    g.fillStyle(top).fillRect(left, 0, width, 9); // lapisan atas
    g.fillStyle(0x000000, 0.1).fillRect(left, 9, width, 3); // bayangannya

    g.fillStyle(stone);
    for (const { x, size } of this.stones) g.fillEllipse(left + x, 20 + size * 1.5, size * 1.6, size * 0.8);

    if (grass === undefined) return; // this level has no grass
    g.fillStyle(grass);
    for (const { x, size: height } of this.tufts) {
      g.fillTriangle(left + x - 5, 1, left + x, 1, left + x - 7, -height * 0.7);
      g.fillTriangle(left + x - 3, 1, left + x + 3, 1, left + x, -height);
      g.fillTriangle(left + x, 1, left + x + 5, 1, left + x + 7, -height * 0.7);
    }
  }
}
