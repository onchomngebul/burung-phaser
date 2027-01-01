import * as Phaser from 'phaser';

// Skor: menyimpan angka sekaligus menampilkannya.
export class Score extends Phaser.GameObjects.Text {
  private value = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, '0', { fontSize: '40px', color: '#ffffff' });
    scene.add.existing(this);
    this.setOrigin(0.5);
    this.setShadow(2, 2, '#00000055', 2); // tetap terbaca di atas awan
    this.setDepth(1); // mirip Order in Layer: di depan pipa
  }

  increase() {
    this.value += 1;
    this.setText(String(this.value));
  }
}
