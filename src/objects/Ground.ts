import * as Phaser from 'phaser';

// Rumpun rumput yang tumbuh di atas tanah.
const TUFTS = [
  { x: 22, height: 9 },
  { x: 76, height: 13 },
  { x: 131, height: 8 },
  { x: 190, height: 12 },
  { x: 268, height: 10 },
  { x: 325, height: 13 },
];

// Batu kecil: posisi dihitung dari pojok kiri atas tanah.
const STONES = [
  { x: 50, y: 30, size: 12 },
  { x: 165, y: 38, size: 9 },
  { x: 285, y: 28, size: 11 },
];

// Tanah: collider-nya diam, yang bergerak cuma gambar hiasannya.
export class Ground extends Phaser.GameObjects.Rectangle {
  private decoration: Phaser.GameObjects.Graphics;

  constructor(
    scene: Phaser.Scene,
    top: number,
    private speed: number,
  ) {
    const width = scene.scale.width;
    const height = scene.scale.height - top;
    super(scene, width / 2, top + height / 2, width, height, 0xded895);
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // true = static body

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
    g.fillStyle(0x6cbf4b).fillRect(left, 0, width, 9); // rumput
    g.fillStyle(0x000000, 0.1).fillRect(left, 9, width, 3); // bayangan rumput

    g.fillStyle(0xc4b878);
    for (const { x, y, size } of STONES) g.fillEllipse(left + x, y, size * 1.6, size * 0.8);

    g.fillStyle(0x6cbf4b);
    for (const { x, height } of TUFTS) {
      g.fillTriangle(left + x - 5, 1, left + x, 1, left + x - 7, -height * 0.7);
      g.fillTriangle(left + x - 3, 1, left + x + 3, 1, left + x, -height);
      g.fillTriangle(left + x, 1, left + x + 5, 1, left + x + 7, -height * 0.7);
    }
  }
}
