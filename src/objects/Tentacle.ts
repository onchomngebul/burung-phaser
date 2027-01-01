import * as Phaser from 'phaser';

export const TENTACLE_LENGTH = 80; // setinggi apa menjulur dari bibir pipa
const WIDTH = 16;
const EXTEND_TIME = 700; // lama menjulur / masuk lagi (ms)
const PAUSE_TIME = 500; // jeda saat di luar dan di dalam pipa (ms)

// Tentakel gurita: sembunyi di belakang pipa, lalu naik-turun.
export class Tentacle extends Phaser.GameObjects.Container {
  constructor(scene: Phaser.Scene, x: number, pipeTop: number) {
    // Posisi awal: seluruh badan tertutup pipa.
    super(scene, x, pipeTop + TENTACLE_LENGTH / 2 + 5);
    this.add(this.drawTentacle());
    scene.add.existing(this);
    this.setSize(WIDTH, TENTACLE_LENGTH);

    // Tween = animasi nilai dari A ke B (mirip DOTween). yoyo = balik lagi.
    const tween = scene.tweens.add({
      targets: this,
      y: pipeTop - TENTACLE_LENGTH / 2,
      duration: EXTEND_TIME,
      ease: 'Sine.easeInOut',
      delay: Phaser.Math.Between(0, 600),
      hold: PAUSE_TIME,
      repeatDelay: PAUSE_TIME,
      yoyo: true,
      repeat: -1, // terus-menerus
    });
    this.once(Phaser.GameObjects.Events.DESTROY, () => tween.remove());
  }

  // Deretan lingkaran yang makin kecil ke ujung, digeser sedikit supaya meliuk.
  private drawTentacle() {
    const g = this.scene.add.graphics();
    const bottom = TENTACLE_LENGTH / 2;

    for (let i = 0; i <= 20; i++) {
      const t = i / 20; // 0 = pangkal, 1 = ujung
      const x = Math.sin(t * Math.PI * 2) * 5;
      const y = Phaser.Math.Linear(bottom, -bottom + 3, t);
      g.fillStyle(0x8e5aa8).fillCircle(x, y, Phaser.Math.Linear(9, 3, t));
    }
    return g;
  }
}
