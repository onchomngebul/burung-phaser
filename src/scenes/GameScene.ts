import * as Phaser from 'phaser';

const FLAP_VELOCITY = -320;

export class GameScene extends Phaser.Scene {
  private bird!: Phaser.GameObjects.Arc;
  private body!: Phaser.Physics.Arcade.Body;
  private info!: Phaser.GameObjects.Text;
  private isDead = false;

  constructor() {
    super('GameScene');
  }

  // preload(): muat gambar/suara. Belum ada aset, jadi belum dipakai.

  // create(): jalan sekali saat scene mulai (mirip Start() di Unity).
  create() {
    this.isDead = false;

    // "GameObject": lingkaran sebagai burung sementara.
    this.bird = this.add.circle(90, 300, 16, 0xffd93d);

    // Tambah "Rigidbody2D" supaya kena gravitasi.
    this.physics.add.existing(this.bird);
    this.body = this.bird.body as Phaser.Physics.Arcade.Body;

    // Tanah + collider statis.
    const ground = this.add.rectangle(180, 615, 360, 50, 0xded895);
    this.physics.add.existing(ground, true); // true = static body
    this.physics.add.collider(this.bird, ground, () => this.die());

    this.info = this.add
      .text(180, 100, 'Klik / Spasi untuk terbang', {
        fontSize: '18px',
        color: '#ffffff',
        align: 'center',
      })
      .setOrigin(0.5);

    // Input: event, bukan dicek tiap frame.
    this.input.on('pointerdown', () => this.flap());
    this.input.keyboard?.on('keydown-SPACE', () => this.flap());
  }

  // update(): jalan tiap frame (mirip Update() di Unity).
  update() {
    // Miringkan burung mengikuti kecepatan jatuh.
    this.bird.angle = Phaser.Math.Clamp(this.body.velocity.y / 10, -25, 90);

    // Batas atas layar.
    if (this.bird.y < 16) {
      this.bird.y = 16;
      this.body.setVelocityY(0);
    }
  }

  private flap() {
    if (this.isDead) {
      this.scene.restart(); // mirip reload scene
      return;
    }
    this.body.setVelocityY(FLAP_VELOCITY);
  }

  private die() {
    if (this.isDead) return;
    this.isDead = true;
    this.info.setText('Jatuh!\nKlik untuk ulang');
  }
}
