import * as Phaser from 'phaser';

const FALL_SPEED = 340;
const DRIFT_SPEED = -90; // jatuh miring ke kiri
const MIN_DELAY = 800; // jeda acak antar meteor (ms)
const MAX_DELAY = 2200;
const RADIUS = 10;

// Pengatur meteor: jatuh tiba-tiba dari atas layar.
export class Meteors {
  readonly group: Phaser.Physics.Arcade.Group;
  private timer?: Phaser.Time.TimerEvent;

  constructor(
    private scene: Phaser.Scene,
    private groundTop: number,
  ) {
    this.group = scene.physics.add.group({
      allowGravity: false, // kecepatan tetap, biar gampang diatur
      velocityX: DRIFT_SPEED,
      velocityY: FALL_SPEED,
    });
    this.scheduleNext();
  }

  // Hancur saat sampai tanah.
  update() {
    for (const meteor of this.group.getChildren().slice() as Phaser.GameObjects.Container[]) {
      if (meteor.y > this.groundTop - RADIUS) meteor.destroy();
    }
  }

  stop() {
    this.timer?.remove();
    this.group.setVelocity(0, 0);
  }

  private scheduleNext() {
    this.timer = this.scene.time.delayedCall(Phaser.Math.Between(MIN_DELAY, MAX_DELAY), () => {
      this.spawn();
      this.scheduleNext();
    });
  }

  private spawn() {
    const x = Phaser.Math.Between(130, this.scene.scale.width + 100);
    const meteor = this.scene.add.container(x, -30, this.drawMeteor());
    meteor.setSize(RADIUS * 2, RADIUS * 2);
    this.group.add(meteor);
  }

  // Ekor api mengarah ke kanan atas, berlawanan dengan arah jatuh.
  private drawMeteor() {
    const g = this.scene.add.graphics();
    g.fillStyle(0xf28c38).fillTriangle(-9, -5, 9, 3, 13, -42);
    g.fillStyle(0xffd166).fillTriangle(-5, -5, 6, 0, 8, -27);
    g.fillStyle(0x5c4a44).fillCircle(0, 0, RADIUS);
    g.fillStyle(0x7a655d).fillCircle(-1.5, -1.5, RADIUS - 3);
    return g;
  }
}
