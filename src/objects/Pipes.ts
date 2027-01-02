import * as Phaser from 'phaser';
import type { PipeColors } from '../levels';
import { Tentacle } from './Tentacle';

const PIPE_INTERVAL = 1500; // jeda antar pipa (ms)
const PIPE_WIDTH = 60;
const FIRST_PIPE_X = 750; // pipa pertama, supaya ada waktu bersiap
const LIP_HEIGHT = 18; // bibir pipa di ujung atas

// Posisi ujung atas pipa. Makin kecil = makin tinggi (sumbu Y ke bawah).
const PIPE_TOP_MIN = 220;
const PIPE_TOP_MAX = 490;

const TENTACLE_CHANCE = 0.2; // 20% pipa berisi tentakel
const TENTACLE_PIPE_TOP_MIN = 350; // lebih pendek, supaya masih ada ruang di atas tentakel

type Pipe = {
  shape: Phaser.GameObjects.Container;
  tentacle?: Tentacle; // tanda ? = boleh tidak ada
  passed: boolean; // sudah dilewati burung?
};

// Pengatur semua pipa (mirip PipeSpawner di Unity).
export class Pipes {
  readonly group: Phaser.Physics.Arcade.Group; // pipa + tentakel, untuk cek tabrakan
  private timer: Phaser.Time.TimerEvent;
  private pipes: Pipe[] = [];

  constructor(
    private scene: Phaser.Scene,
    private groundTop: number,
    speed: number,
    private colors: PipeColors,
  ) {
    // Semua isi group: tanpa gravitasi, otomatis jalan ke kiri.
    this.group = scene.physics.add.group({ allowGravity: false, velocityX: speed });

    // Layar lebar: isi dulu dengan pipa, biar tidak menunggu lama di awal.
    const spawnX = this.spawnX();
    const distance = Math.abs(speed) * (PIPE_INTERVAL / 1000); // jarak antar pipa
    const count = Math.max(0, Math.floor((spawnX - FIRST_PIPE_X) / distance) + 1);
    for (let i = count - 1; i >= 0; i--) this.spawn(spawnX - i * distance);

    // Mirip InvokeRepeating: panggil spawn berkala.
    this.timer = scene.time.addEvent({
      delay: PIPE_INTERVAL,
      loop: true,
      callback: () => this.spawn(this.spawnX()),
    });
  }

  // Hapus pipa yang sudah keluar layar kiri (mirip Destroy(gameObject)).
  update() {
    this.pipes = this.pipes.filter((pipe) => {
      if (this.rightEdge(pipe) >= 0) return true;
      pipe.shape.destroy();
      pipe.tentacle?.destroy();
      return false;
    });
  }

  // True sekali saja untuk tiap pipa yang baru dilewati.
  checkPassed(birdX: number) {
    const pipe = this.pipes.find((p) => !p.passed && this.rightEdge(p) < birdX);
    if (!pipe) return false;
    pipe.passed = true;
    return true;
  }

  stop() {
    this.timer.remove();
    this.group.setVelocityX(0);
  }

  // Tepat di luar layar kanan.
  private spawnX() {
    return this.scene.scale.width + PIPE_WIDTH / 2;
  }

  private spawn(x: number) {
    const hasTentacle = Math.random() < TENTACLE_CHANCE;
    const top = Phaser.Math.Between(
      hasTentacle ? TENTACLE_PIPE_TOP_MIN : PIPE_TOP_MIN,
      PIPE_TOP_MAX,
    );

    // Tentakel dibuat lebih dulu supaya ada di belakang pipa.
    let tentacle: Tentacle | undefined;
    if (hasTentacle) {
      tentacle = new Tentacle(this.scene, x, top);
      this.group.add(tentacle);
    }

    const height = this.groundTop - top;
    const shape = this.scene.add.container(x, top + height / 2, this.drawPipe(height));
    shape.setSize(PIPE_WIDTH, height); // ukuran hitbox
    this.group.add(shape); // masuk group = otomatis dapat body

    this.pipes.push({ shape, tentacle, passed: false });
  }

  // Titik (0,0) = tengah pipa. Satu warna + sisi kanan sedikit gelap.
  private drawPipe(height: number) {
    const g = this.scene.add.graphics();
    const top = -height / 2;
    const bodyWidth = PIPE_WIDTH - 8;

    g.fillStyle(this.colors.body).fillRect(-bodyWidth / 2, top, bodyWidth, height);
    g.fillStyle(0x000000, 0.12).fillRect(bodyWidth / 2 - 14, top, 14, height);
    g.fillStyle(this.colors.lip).fillRect(-PIPE_WIDTH / 2, top, PIPE_WIDTH, LIP_HEIGHT);
    g.fillStyle(0x000000, 0.12).fillRect(PIPE_WIDTH / 2 - 16, top, 16, LIP_HEIGHT);
    return g;
  }

  private rightEdge(pipe: Pipe) {
    return pipe.shape.x + PIPE_WIDTH / 2;
  }
}
