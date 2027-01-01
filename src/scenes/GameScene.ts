import * as Phaser from 'phaser';
import { Bird } from '../objects/Bird';
import { Pipes } from '../objects/Pipes';
import { Score } from '../objects/Score';

const GROUND_TOP = 590; // batas atas tanah

// GameScene cuma mengatur (mirip GameManager). Detail tiap object ada di src/objects/.
export class GameScene extends Phaser.Scene {
  private bird!: Bird;
  private pipes!: Pipes;
  private score!: Score;
  private info!: Phaser.GameObjects.Text;
  private isDead = false;

  constructor() {
    super('GameScene');
  }

  // preload(): muat gambar/suara. Belum ada aset, jadi belum dipakai.

  // create(): jalan sekali saat scene mulai (mirip Start() di Unity).
  create() {
    console.log('create jalan');
    this.isDead = false;

    this.bird = new Bird(this, 90, 300);
    this.pipes = new Pipes(this, GROUND_TOP);
    this.score = new Score(this, 180, 50);

    // Tanah + collider statis.
    const ground = this.add.rectangle(180, 615, 360, 50, 0xded895);
    this.physics.add.existing(ground, true); // true = static body

    this.info = this.add
      .text(180, 100, 'Klik / Spasi untuk terbang', {
        fontSize: '18px',
        color: '#ffffff',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(1); // mirip Order in Layer: di depan pipa

    // collider = menahan (OnCollisionEnter2D), overlap = trigger (OnTriggerEnter2D).
    this.physics.add.collider(this.bird, ground, () => this.die());
    this.physics.add.overlap(this.bird, this.pipes.group, () => this.die());

    // Input: event, bukan dicek tiap frame.
    this.input.on('pointerdown', () => this.onTap());
    this.input.keyboard?.on('keydown-SPACE', () => this.onTap());
  }

  // update(): jalan tiap frame (mirip Update() di Unity).
  update() {
    this.bird.update();
    if (this.isDead) return;

    this.pipes.update();
    if (this.pipes.checkPassed(this.bird.x)) this.score.increase();
  }

  private onTap() {
    console.log('flap!');
    if (this.isDead) {
      this.scene.restart(); // mirip reload scene
      return;
    }
    this.info.setVisible(false); // petunjuk hilang setelah mulai main
    this.bird.flap();
  }

  private die() {
    if (this.isDead) return;
    this.isDead = true;
    this.pipes.stop(); // pipa berhenti, burung tetap jatuh ke tanah
    this.info.setText('Kalah!\nKlik untuk ulang').setVisible(true);
  }
}
