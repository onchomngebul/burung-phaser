import * as Phaser from 'phaser';

const HEART_GAP = 30; // jarak antar hati (px)
const FULL_COLOR = 0xe84a5f;
const EMPTY_COLOR = 0x2b2b3a;

// Player lives: menyimpan sisa nyawa dan menggambar hatinya.
export class Lives {
  private left: number;
  private hearts: Phaser.GameObjects.Graphics[];

  // left = total: default penuh, kecuali diisi angka lain.
  constructor(scene: Phaser.Scene, x: number, y: number, total: number, left = total) {
    this.left = left;
    this.hearts = Array.from({ length: total }, (_, i) =>
      scene.add.graphics({ x: x + i * HEART_GAP, y }).setDepth(2),
    );
    this.redraw();
  }

  lose() {
    this.left -= 1;
    this.redraw();
  }

  getLeft() {
    return this.left;
  }

  isEmpty() {
    return this.left <= 0;
  }

  // Red = nyawa tersisa, dark = sudah hilang.
  private redraw() {
    this.hearts.forEach((g, i) => {
      const isFull = i < this.left;
      g.clear();
      g.fillStyle(isFull ? FULL_COLOR : EMPTY_COLOR, isFull ? 1 : 0.35);
      g.fillCircle(-5, -3, 6);
      g.fillCircle(5, -3, 6);
      g.fillTriangle(-10.5, -0.5, 10.5, -0.5, 0, 11);
    });
  }
}
