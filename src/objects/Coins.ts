import * as Phaser from 'phaser';

const COIN_CHANCE = 0.8; // 80% pipa punya koin, termasuk yang bertentakel
const RADIUS = 12;
const HEIGHT_ABOVE_PIPE = 34; // jarak tengah koin dari ujung pipa (px)
const SPIN_TIME = 500; // lama setengah putaran (ms)

// Gold coins above the pipes. Bukan skor: dikumpulkan untuk upgrade.
export class Coins {
  readonly group: Phaser.Physics.Arcade.Group;

  constructor(
    private scene: Phaser.Scene,
    speed: number,
  ) {
    this.group = scene.physics.add.group({ allowGravity: false, velocityX: speed });
  }

  // Called by Pipes for every new pipe.
  trySpawn(x: number, pipeTop: number) {
    if (Math.random() >= COIN_CHANCE) return;

    const picture = this.scene.add.graphics();
    drawCoin(picture, RADIUS);
    const coin = this.scene.add.container(x, pipeTop - HEIGHT_ABOVE_PIPE, picture);
    coin.setSize(RADIUS * 2, RADIUS * 2); // ukuran hitbox
    this.group.add(coin);

    // Only the picture gets thin, hitbox-nya tetap. Terlihat seperti berputar.
    const tween = this.scene.tweens.add({
      targets: picture,
      scaleX: 0.2,
      duration: SPIN_TIME,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1,
    });
    coin.once(Phaser.GameObjects.Events.DESTROY, () => tween.remove());
  }

  // Hapus koin yang terlewat dan sudah keluar layar.
  update() {
    for (const coin of this.group.getChildren().slice() as Phaser.GameObjects.Container[]) {
      if (coin.x < -RADIUS) coin.destroy();
    }
  }

  stop() {
    this.group.setVelocityX(0);
  }
}

// Dipakai juga oleh CoinCounter.
export function drawCoin(g: Phaser.GameObjects.Graphics, radius: number) {
  g.fillStyle(0xd9961a).fillCircle(0, 0, radius); // pinggir
  g.fillStyle(0xffd23f).fillCircle(0, 0, radius * 0.78);
  g.fillStyle(0xd9961a).fillRect(-radius * 0.14, -radius * 0.42, radius * 0.28, radius * 0.84);
}
