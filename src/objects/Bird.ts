import * as Phaser from 'phaser';

const LIFT = -1900; // dorongan ke atas selama ditahan (melawan gravitasi 900)
const MAX_SPEED_Y = 320; // batas kecepatan naik/turun
const HITBOX_WIDTH = 40;
const HITBOX_HEIGHT = 16;

// Burung: Container = GameObject kosong (parent), gambarnya jadi child.
export class Bird extends Phaser.GameObjects.Container {
  declare body: Phaser.Physics.Arcade.Body;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    this.add(this.drawBird());
    this.setDepth(1); // di depan rintangan

    scene.add.existing(this); // tampilkan di scene
    this.setSize(HITBOX_WIDTH, HITBOX_HEIGHT); // paruh dan ekor tidak dihitung
    scene.physics.add.existing(this); // tambah "Rigidbody2D"
    this.body.setMaxVelocityY(MAX_SPEED_Y);
  }

  // isHolding = tombol sedang ditahan. Mirip AddForce selama Input.GetKey().
  update(isHolding: boolean) {
    this.body.setAccelerationY(isHolding ? LIFT : 0);

    // Hidung mengikuti arah gerak.
    this.angle = Phaser.Math.Clamp(this.body.velocity.y / 10, -25, 30);

    // Batas atas layar.
    if (this.y < HITBOX_HEIGHT) {
      this.y = HITBOX_HEIGHT;
      this.body.setVelocityY(0);
    }
  }

  // Titik (0,0) = tengah burung.
  private drawBird() {
    const g = this.scene.add.graphics();
    g.fillStyle(0xb8432f).fillTriangle(-18, 0, -35, -7, -32, 5); // ekor
    g.fillStyle(0xc94f3a).fillEllipse(0, 0, 48, 18); // badan, sisi gelap
    g.fillStyle(0xe8674f).fillEllipse(0, -1.5, 46, 14); // badan, sisi terang
    g.fillStyle(0xf7c948).fillTriangle(21, -4, 34, 1, 21, 4); // paruh
    g.fillStyle(0x222222).fillCircle(15, -3, 2); // mata
    g.fillStyle(0x9c3626).fillTriangle(6, -2, -8, -2, -20, 9); // sayap
    return g;
  }
}
