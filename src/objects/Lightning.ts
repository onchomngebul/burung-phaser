import * as Phaser from 'phaser';

const BOLT_LENGTH = 100;
const BOLT_WIDTH = 14;
const BOLT_TIME = 350; // lama petir menyala (ms)

// Sambaran petir: menyala sebentar lalu hilang.
export class Lightning {
  readonly group: Phaser.Physics.Arcade.Group;

  constructor(
    private scene: Phaser.Scene,
    speed: number,
  ) {
    this.group = scene.physics.add.group({ allowGravity: false, velocityX: speed });
  }

  // x, y = titik awal petir (perut awan).
  strike(x: number, y: number) {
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
