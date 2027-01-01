import * as Phaser from 'phaser';
import { Bird } from '../objects/Bird';
import { Clouds } from '../objects/Clouds';
import { Eagles } from '../objects/Eagles';
import { Ground } from '../objects/Ground';
import { Meteors } from '../objects/Meteors';
import { Pipes } from '../objects/Pipes';
import { Scenery } from '../objects/Scenery';
import { Score } from '../objects/Score';

const GAME_HEIGHT = 640;
const GROUND_TOP = 590; // batas atas tanah
const SCROLL_SPEED = -150; // kecepatan pipa dan tanah, minus = ke kiri
const MIN_WIDTH = 360; // kalau jendela browser sangat sempit
const BIRD_X = 0.2; // posisi burung: 20% dari lebar layar
const CLOUD_FACTOR = 0.25; // paralaks awan: 25% dari kecepatan tanah

// GameScene cuma mengatur (mirip GameManager). Detail tiap object ada di src/objects/.
export class GameScene extends Phaser.Scene {
  private clouds!: Clouds;
  private scenery!: Scenery;
  private ground!: Ground;
  private bird!: Bird;
  private pipes!: Pipes;
  private eagles!: Eagles;
  private meteors!: Meteors;
  private score!: Score;
  private info!: Phaser.GameObjects.Text;
  private spaceKey?: Phaser.Input.Keyboard.Key;
  private isDead = false;

  constructor() {
    super('GameScene');
  }

  // preload(): muat gambar/suara. Belum ada aset, jadi belum dipakai.

  // create(): jalan sekali saat scene mulai (mirip Start() di Unity).
  create() {
    console.log('create jalan');
    this.isDead = false;
    this.fitToBrowser();
    const { width } = this.scale;

    // Urutan dibuat = urutan gambar: yang pertama paling belakang.
    this.clouds = new Clouds(this, SCROLL_SPEED * CLOUD_FACTOR);
    this.scenery = new Scenery(this, GROUND_TOP, SCROLL_SPEED);
    this.ground = new Ground(this, GROUND_TOP, SCROLL_SPEED);
    this.bird = new Bird(this, width * BIRD_X, 300);
    this.pipes = new Pipes(this, GROUND_TOP, SCROLL_SPEED);
    this.eagles = new Eagles(this, this.bird);
    this.meteors = new Meteors(this, GROUND_TOP);
    this.score = new Score(this, width / 2, 50);

    this.info = this.add
      .text(width / 2, 110, 'Tahan klik kiri / Spasi untuk naik\nKlik kanan untuk dash', {
        fontSize: '18px',
        color: '#ffffff',
        align: 'center',
        lineSpacing: 6,
      })
      .setOrigin(0.5)
      .setShadow(1, 1, '#00000099', 3)
      .setDepth(1); // mirip Order in Layer: di depan rintangan

    // collider = menahan (OnCollisionEnter2D), overlap = trigger (OnTriggerEnter2D).
    this.physics.add.collider(this.bird, this.ground, () => this.die());
    const hazards = [
      this.pipes.group,
      this.eagles.group,
      this.meteors.group,
      this.clouds.lightning.group,
    ];
    this.physics.add.overlap(this.bird, hazards, () => this.die());

    // Meteor hancur kalau kena pipa.
    this.physics.add.overlap(this.meteors.group, this.pipes.group, (meteor) => meteor.destroy());

    // Event: sekali saat mulai ditekan. Status "sedang ditahan" dicek di update().
    this.spaceKey = this.input.keyboard?.addKey('SPACE');
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (pointer.button === 2) this.onDash(); // 2 = tombol kanan
      else this.onPress();
    });
    this.spaceKey?.on('down', () => this.onPress());
  }

  // update(): jalan tiap frame (mirip Update() di Unity).
  update(_time: number, delta: number) {
    this.bird.update();
    if (this.isDead) return; // dunia berhenti, burung tetap jatuh

    this.bird.fly(this.isHolding(), delta);
    this.clouds.update(delta);
    this.scenery.update(delta);
    this.ground.update(delta);
    this.eagles.update();
    this.meteors.update();
    this.pipes.update();
    if (this.pipes.checkPassed(this.bird.x)) this.score.increase();
  }

  // Tinggi game tetap 640, lebarnya mengikuti bentuk jendela browser.
  private fitToBrowser() {
    const { width, height } = this.scale.parentSize;
    const gameWidth = Math.round((GAME_HEIGHT * width) / height);
    this.scale.setGameSize(Math.max(MIN_WIDTH, gameWidth), GAME_HEIGHT);
  }

  // Mirip Input.GetMouseButton(0) || Input.GetKey(KeyCode.Space).
  private isHolding() {
    return this.input.activePointer.leftButtonDown() || !!this.spaceKey?.isDown;
  }

  private onPress() {
    if (this.isDead) {
      this.scene.restart(); // mirip reload scene
      return;
    }
    this.info.setVisible(false); // petunjuk hilang setelah mulai main
  }

  private onDash() {
    if (!this.isDead) this.bird.dash();
  }

  private die() {
    if (this.isDead) return;
    this.isDead = true;

    this.bird.stop();
    this.pipes.stop();
    this.eagles.stop();
    this.meteors.stop();
    this.clouds.lightning.stop();
    this.info.setText('Kalah!\nKlik untuk ulang').setVisible(true);
  }
}
