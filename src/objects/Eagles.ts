import * as Phaser from 'phaser';

const EAGLE_SPEED = -550; // jauh lebih cepat dari pipa
const MIN_DELAY = 3500; // jeda acak antar elang (ms)
const MAX_DELAY = 7000;

// Elang hanya terbang di bagian atas layar.
const MIN_Y = 24;
const MAX_Y = 190;

// Pengatur elang: muncul dari kanan dengan jeda acak.
export class Eagles {
  readonly group: Phaser.Physics.Arcade.Group;
  private timer?: Phaser.Time.TimerEvent;

  constructor(
    private scene: Phaser.Scene,
    private target: { y: number }, // burung pemain
  ) {
    this.group = scene.physics.add.group({ allowGravity: false, velocityX: EAGLE_SPEED });
    this.scheduleNext();
  }

  update() {
    // slice() = salinan daftar, karena destroy() mengubah isi group.
    for (const eagle of this.group.getChildren().slice() as Phaser.GameObjects.Container[]) {
      if (eagle.x < -40) eagle.destroy();
    }
  }

  stop() {
    this.timer?.remove();
    this.group.setVelocityX(0);
  }

  private scheduleNext() {
    this.timer = this.scene.time.delayedCall(Phaser.Math.Between(MIN_DELAY, MAX_DELAY), () => {
      this.spawn();
      this.scheduleNext(); // jeda berikutnya diacak lagi
    });
  }

  private spawn() {
    // Burung di atas: diincar setinggi itu. Burung di bawah: elang lewat acak.
    const y =
      this.target.y < MAX_Y ? Math.max(this.target.y, MIN_Y) : Phaser.Math.Between(MIN_Y, MAX_Y);
    const eagle = this.scene.add.container(this.scene.scale.width + 40, y, this.drawEagle());
    eagle.setSize(48, 16); // ukuran hitbox
    this.group.add(eagle);
  }

  // Menghadap kiri.
  private drawEagle() {
    const g = this.scene.add.graphics();
    g.fillStyle(0x4a3628).fillTriangle(-6, -2, 12, -2, 20, -22); // sayap belakang
    g.fillStyle(0x6b4e37).fillEllipse(0, 0, 50, 15); // badan
    g.fillTriangle(18, 0, 36, -6, 34, 7); // ekor
    g.fillStyle(0xf5f0e6).fillEllipse(-20, -2, 18, 12); // kepala
    g.fillStyle(0xf2b134).fillTriangle(-27, -4, -37, 2, -27, 3); // paruh
    g.fillStyle(0x222222).fillCircle(-22, -3, 1.8); // mata
    g.fillStyle(0x4a3628).fillTriangle(-8, 0, 12, 0, 26, 17); // sayap depan
    return g;
  }
}
