import * as Phaser from 'phaser';
import { DEFAULT_LIVES, LEVELS, type Level } from '../levels';
import { Bird } from '../objects/Bird';
import { Clouds } from '../objects/Clouds';
import { Eagles } from '../objects/Eagles';
import { Ground } from '../objects/Ground';
import { Lives } from '../objects/Lives';
import { Meteors } from '../objects/Meteors';
import { Pipes } from '../objects/Pipes';
import { Scenery } from '../objects/Scenery';
import { Score } from '../objects/Score';

const START_LEVEL = 5; // change to 2-5 to test a level (untuk uji coba)
const NEXT_LEVEL_DELAY = 700; // jeda sebelum klik diterima (ms)

const GAME_HEIGHT = 640;
const GROUND_TOP = 590; // batas atas tanah
const SCROLL_SPEED = -150; // kecepatan pipa dan tanah, minus = ke kiri
const MIN_WIDTH = 360; // kalau jendela browser sangat sempit
const BIRD_X = 0.2; // posisi burung: 20% dari lebar layar
const CLOUD_FACTOR = 0.25; // paralaks awan: 25% dari kecepatan tanah

// playing = main, dead = kalah, won = level selesai.
type GameState = 'playing' | 'dead' | 'won';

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
  private lives!: Lives;
  private info!: Phaser.GameObjects.Text;
  private spaceKey?: Phaser.Input.Keyboard.Key;
  private state: GameState = 'playing';
  private canContinue = false; // won: boleh klik lanjut?
  private levelIndex = 0; // mulai dari 0, seperti index array
  private level!: Level;

  constructor() {
    super('GameScene');
  }

  // preload(): muat gambar/suara. Belum ada aset, jadi belum dipakai.

  // init(): runs before create(). Menerima data dari scene.restart().
  init(data: { levelIndex?: number }) {
    this.levelIndex = data.levelIndex ?? START_LEVEL - 1;
    this.level = LEVELS[this.levelIndex];
  }

  // create(): jalan sekali saat scene mulai (mirip Start() di Unity).
  create() {
    console.log('create jalan');
    this.state = 'playing';
    this.canContinue = false;
    this.fitToBrowser();
    const { width } = this.scale;
    const { name, target, sky, background, clouds, ground, pipes } = this.level;
    this.cameras.main.setBackgroundColor(sky);

    // Urutan dibuat = urutan gambar: yang pertama paling belakang.
    this.scenery = new Scenery(this, GROUND_TOP, SCROLL_SPEED, background);
    this.clouds = new Clouds(this, SCROLL_SPEED * CLOUD_FACTOR, clouds);
    this.ground = new Ground(this, GROUND_TOP, SCROLL_SPEED, ground);
    this.bird = new Bird(this, width * BIRD_X, 300);
    this.pipes = new Pipes(this, GROUND_TOP, SCROLL_SPEED, pipes);
    this.eagles = new Eagles(this, this.bird);
    this.meteors = new Meteors(this, GROUND_TOP);
    this.score = new Score(this, width / 2, 50, target);

    this.lives = new Lives(this, 28, 54, this.level.lives ?? DEFAULT_LIVES);

    const levelTitle = `Level ${this.levelIndex + 1}: ${name}`;
    this.add
      .text(16, 16, levelTitle, { fontSize: '18px', color: '#ffffff' })
      .setShadow(1, 1, '#00000099', 3)
      .setDepth(1);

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
    this.physics.add.collider(this.bird, this.ground, () => this.hitGround());
    const hazards = [
      this.pipes.group,
      this.eagles.group,
      this.meteors.group,
      this.clouds.lightning.group,
    ];
    this.physics.add.overlap(this.bird, hazards, () => this.hit());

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
    if (this.state !== 'playing') return; // dunia berhenti

    this.bird.fly(this.isHolding(), delta);
    this.clouds.update(delta);
    this.scenery.update(delta);
    this.ground.update(delta);
    this.eagles.update();
    this.meteors.update();
    this.pipes.update();
    if (this.pipes.checkPassed(this.bird.x)) {
      this.score.increase();
      if (this.score.isComplete()) this.win();
    }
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
    if (this.state === 'dead') {
      this.scene.restart({ levelIndex: this.levelIndex }); // ulang level yang sama
      return;
    }
    if (this.state === 'won') {
      // % = setelah level terakhir, kembali ke level 1.
      const next = (this.levelIndex + 1) % LEVELS.length;
      if (this.canContinue) this.scene.restart({ levelIndex: next });
      return;
    }
    this.info.setVisible(false); // petunjuk hilang setelah mulai main
  }

  private onDash() {
    if (this.state === 'playing') this.bird.dash();
  }

  private win() {
    this.state = 'won';
    this.physics.pause(); // semua berhenti, burung tidak bisa kalah lagi
    this.bird.stop();

    const isLast = this.levelIndex === LEVELS.length - 1;
    const message = isLast
      ? 'Tamat! Semua level selesai!\nKlik untuk main lagi dari level 1'
      : `Level ${this.levelIndex + 1} selesai!\nKlik untuk lanjut ke ${LEVELS[this.levelIndex + 1].name}`;
    this.info.setText(message).setVisible(true);

    // Short wait, supaya pesannya tidak terlewat karena klik terakhir.
    this.time.delayedCall(NEXT_LEVEL_DELAY, () => (this.canContinue = true));
  }

  // Kena rintangan: nyawa -1. Level baru berakhir kalau nyawa habis.
  private hit() {
    if (this.state !== 'playing' || this.bird.isSafe()) return;
    this.lives.lose();
    if (this.lives.isEmpty()) this.die();
    else this.bird.hurt();
  }

  private hitGround() {
    this.hit();
    if (this.state === 'playing') this.bird.bounce(); // pantulkan supaya bisa terbang lagi
  }

  private die() {
    this.state = 'dead';

    this.bird.stop();
    this.pipes.stop();
    this.eagles.stop();
    this.meteors.stop();
    this.clouds.lightning.stop();
    this.info.setText('Nyawa habis!\nKlik untuk ulang level ini').setVisible(true);
  }
}
