import * as Phaser from 'phaser';
import { CLOUD_FACTOR, GROUND_TOP } from '../config';
import { DEFAULT_LIVES, LEVELS, type Level } from '../levels';
import { Asteroids } from '../objects/Asteroids';
import { Bird } from '../objects/Bird';
import { Clouds } from '../objects/Clouds';
import { CoinCounter } from '../objects/CoinCounter';
import { Coins } from '../objects/Coins';
import { Eagles } from '../objects/Eagles';
import { Ground } from '../objects/Ground';
import { Lives } from '../objects/Lives';
import { Meteors } from '../objects/Meteors';
import { Pipes } from '../objects/Pipes';
import { Scenery } from '../objects/Scenery';
import { Score } from '../objects/Score';
import { getShowHitbox, saveRecord } from '../save';
import { Button } from '../ui/Button';
import { fitToBrowser } from '../ui/fitToBrowser';

const NEXT_LEVEL_DELAY = 700; // jeda sebelum klik diterima (ms)
const BIRD_X = 0.2; // posisi burung: 20% dari lebar layar

// playing = main, dead = kalah, won = level selesai.
type GameState = 'playing' | 'dead' | 'won';

// GameScene cuma mengatur (mirip GameManager). Detail tiap object ada di src/objects/.
export class GameScene extends Phaser.Scene {
  private clouds?: Clouds;
  private asteroids?: Asteroids;
  private scenery!: Scenery;
  private ground!: Ground;
  private bird!: Bird;
  private pipes!: Pipes;
  private coins!: Coins;
  private coinCounter!: CoinCounter;
  private eagles!: Eagles;
  private meteors?: Meteors; // hanya ada di level tertentu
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

  // init(): runs before create(). Menerima data dari scene.start() / restart().
  init(data: { levelIndex?: number }) {
    this.levelIndex = data.levelIndex ?? 0;
    this.level = LEVELS[this.levelIndex];
  }

  // create(): jalan sekali saat scene mulai (mirip Start() di Unity).
  create() {
    console.log('create jalan');
    this.state = 'playing';
    this.canContinue = false;
    fitToBrowser(this);
    if (getShowHitbox()) this.physics.world.createDebugGraphic();
    const { width } = this.scale;
    const { name, target, sky, background, clouds, stormClouds, ground, pipes, stormChance } =
      this.level;
    this.cameras.main.setBackgroundColor(sky);
    const scrollSpeed = -this.level.speed; // minus = ke kiri

    // Urutan dibuat = urutan gambar: yang pertama paling belakang.
    this.scenery = new Scenery(this, GROUND_TOP, scrollSpeed, background);
    const cloudSpeed = scrollSpeed * CLOUD_FACTOR;
    this.clouds = clouds
      ? new Clouds(this, cloudSpeed, clouds, stormChance, stormClouds)
      : undefined;
    this.asteroids = this.level.asteroids
      ? new Asteroids(this, cloudSpeed, stormChance)
      : undefined;
    this.ground = new Ground(this, GROUND_TOP, scrollSpeed, ground);
    this.bird = new Bird(this, width * BIRD_X, 300);
    this.coins = new Coins(this, scrollSpeed); // sebelum Pipes, karena Pipes menaruh koin
    this.pipes = new Pipes(
      this,
      GROUND_TOP,
      scrollSpeed,
      pipes,
      this.level.maxPipeHeight,
      this.coins,
    );
    this.eagles = new Eagles(this, this.bird);
    this.meteors = this.level.meteors ? new Meteors(this, GROUND_TOP) : undefined;
    this.score = new Score(this, width / 2, 50, target);

    this.lives = new Lives(this, 28, 54, this.level.lives ?? DEFAULT_LIVES);
    this.coinCounter = new CoinCounter(this, 28, 84);

    const levelTitle = `Level ${this.levelIndex + 1}: ${name}`;
    this.add
      .text(16, 16, levelTitle, { fontSize: '18px', color: '#ffffff' })
      .setShadow(1, 1, '#00000099', 3)
      .setDepth(1);

    this.info = this.add
      .text(width / 2, 120, 'Tahan klik kiri / Spasi untuk naik\nKlik kanan untuk dash\nEsc untuk ke menu', {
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
    const hazards = [this.pipes.group, this.eagles.group];
    this.physics.add.overlap(this.bird, hazards, () => this.hit());

    this.physics.add.overlap(this.bird, this.coins.group, (_bird, coin) => {
      if (this.state !== 'playing') return;
      coin.destroy();
      this.coinCounter.increase();
    });

    // ?? = pakai yang kanan kalau yang kiri tidak ada (sama seperti di C#).
    const lightning = (this.clouds ?? this.asteroids)?.lightning;
    if (lightning) this.physics.add.overlap(this.bird, lightning.group, () => this.hit());

    if (this.meteors) {
      this.physics.add.overlap(this.bird, this.meteors.group, () => this.hit());
      // Meteor hancur kalau kena pipa.
      this.physics.add.overlap(this.meteors.group, this.pipes.group, (meteor) => meteor.destroy());
    }

    // Event: sekali saat mulai ditekan. Status "sedang ditahan" dicek di update().
    this.spaceKey = this.input.keyboard?.addKey('SPACE');
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer, over: unknown[]) => {
      if (over.length > 0) return; // the click is on a button (tombol Menu)
      if (pointer.button === 2) this.onDash(); // 2 = tombol kanan
      else this.onPress();
    });
    this.spaceKey?.on('down', () => this.onPress());
    this.input.keyboard?.on('keydown-ESC', () => this.goToMenu());
  }

  // update(): jalan tiap frame (mirip Update() di Unity).
  update(_time: number, delta: number) {
    this.bird.update();
    if (this.state !== 'playing') return; // dunia berhenti

    this.bird.fly(this.isHolding(), delta);
    this.clouds?.update(delta); // ?. = lewati kalau tidak ada
    this.asteroids?.update(delta);
    this.scenery.update(delta);
    this.ground.update(delta);
    this.eagles.update();
    this.meteors?.update();
    this.pipes.update();
    this.coins.update();
    if (this.pipes.checkPassed(this.bird.x)) {
      this.score.increase();
      if (this.score.isComplete()) this.win();
    }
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
      if (!this.canContinue) return;
      const next = this.levelIndex + 1;
      if (next < LEVELS.length) this.scene.restart({ levelIndex: next });
      else this.scene.start('MenuScene'); // all levels done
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
      ? 'Tamat! Semua level selesai!\nKlik untuk kembali ke menu'
      : `Level ${this.levelIndex + 1} selesai!\nKlik untuk lanjut ke ${LEVELS[this.levelIndex + 1].name}`;
    this.showResult(message);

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
    this.coins.stop();
    this.eagles.stop();
    this.meteors?.stop();
    this.clouds?.lightning.stop();
    this.asteroids?.lightning.stop();
    this.showResult('Nyawa habis!\nKlik untuk ulang level ini');
  }

  // End of a level: simpan rekor, tampilkan pesan dan tombol Menu.
  private showResult(message: string) {
    const isNewRecord = this.saveResult();
    this.info.setText(isNewRecord ? `${message}\nRekor baru!` : message).setVisible(true);
    new Button(this, this.scale.width / 2, 210, 'Menu', () => this.goToMenu(), 160);
  }

  private saveResult() {
    const hearts = this.state === 'won' ? this.lives.getLeft() : 0;
    return saveRecord(this.levelIndex, this.score.getValue(), hearts);
  }

  private goToMenu() {
    if (this.state === 'playing') this.saveResult(); // keluar di tengah level
    this.scene.start('MenuScene');
  }
}
