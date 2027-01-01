import * as Phaser from 'phaser';

const FLAP_VELOCITY = -320; // minus = ke atas
const RADIUS = 16;

// Burung: lingkaran + physics body (mirip prefab dengan Rigidbody2D).
export class Bird extends Phaser.GameObjects.Arc {
  declare body: Phaser.Physics.Arcade.Body;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, RADIUS, 0, 360, false, 0xffd93d);
    scene.add.existing(this); // tampilkan di scene
    scene.physics.add.existing(this); // tambah "Rigidbody2D"
  }

  flap() {
    this.body.setVelocityY(FLAP_VELOCITY);
  }

  // Dipanggil dari GameScene.update(), tidak otomatis seperti di Unity.
  update() {
    // Miringkan burung mengikuti kecepatan jatuh.
    this.angle = Phaser.Math.Clamp(this.body.velocity.y / 10, -25, 90);

    // Batas atas layar.
    if (this.y < RADIUS) {
      this.y = RADIUS;
      this.body.setVelocityY(0);
    }
  }
}
