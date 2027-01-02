import * as Phaser from 'phaser';

const BOLT_LENGTH = 100;
const BOLT_WIDTH = 14;
const BOLT_TIME = 350; // lama petir menyala (ms)
const STRIKE_INTERVAL = 2000; // jeda antar sambaran (ms)
const WARNING_TIME = 500; // berkedip dulu sebelum menyambar (ms)
const BLINK_TIME = 80;

// Something that can strike: awan petir atau asteroid petir.
export type StormSource = {
  shape: Phaser.GameObjects.Graphics;
  isStorm: boolean;
  strikeIn: number; // sisa waktu sampai sambaran berikutnya (ms)
};

// Sambaran petir: menyala sebentar lalu hilang.
export class Lightning {
  readonly group: Phaser.Physics.Arcade.Group;

  constructor(
    private scene: Phaser.Scene,
    speed: number,
  ) {
    this.group = scene.physics.add.group({ allowGravity: false, velocityX: speed });
  }

  // New source from the right: undi jadi petir atau biasa.
  roll(source: StormSource, chance: number) {
    source.isStorm = Math.random() < chance;
    source.strikeIn = STRIKE_INTERVAL;
    source.shape.setAlpha(1);
  }

  // offsetY = jarak dari tengah gambar ke titik awal petir.
  charge(source: StormSource, offsetY: number, delta: number) {
    source.strikeIn -= delta;

    // Berkedip sebagai peringatan.
    const isWarning = source.strikeIn < WARNING_TIME;
    const isDim = isWarning && Math.floor(source.strikeIn / BLINK_TIME) % 2 === 0;
    source.shape.setAlpha(isDim ? 0.5 : 1);

    if (source.strikeIn <= 0) {
      this.strike(source.shape.x, source.shape.y + offsetY);
      source.strikeIn = STRIKE_INTERVAL;
      source.shape.setAlpha(1);
    }
  }

  // x, y = titik awal petir.
  private strike(x: number, y: number) {
    const bolt = this.scene.add.container(x, y + BOLT_LENGTH / 2, this.drawBolt());
    bolt.setSize(BOLT_WIDTH, BOLT_LENGTH);
    this.group.add(bolt);
    this.scene.time.delayedCall(BOLT_TIME, () => bolt.destroy()); // mirip Destroy(obj, t)
  }

  stop() {
    this.group.setVelocityX(0);
  }

  private drawBolt() {
    const g = this.scene.add.graphics();
    const half = BOLT_LENGTH / 2;
    g.fillStyle(0xffe45c);
    g.fillTriangle(-3, -half, 9, -half, -8, 8);
    g.fillTriangle(8, -8, -9, 6, -2, half);
    g.fillTriangle(-8, 8, 8, -8, 2, 4);
    return g;
  }
}
