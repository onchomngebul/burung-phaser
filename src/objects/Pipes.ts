import * as Phaser from 'phaser';

const PIPE_SPEED = -150; // minus = ke kiri
const PIPE_INTERVAL = 1500; // jeda antar pipa (ms)
const PIPE_GAP = 160; // tinggi celah
const PIPE_WIDTH = 60;
const PIPE_MIN_HEIGHT = 60; // supaya celah tidak mepet langit/tanah

// Satu pasang pipa (atas + bawah).
type PipePair = {
  top: Phaser.GameObjects.Rectangle;
  bottom: Phaser.GameObjects.Rectangle;
  passed: boolean; // sudah dilewati burung?
};

// Pengatur semua pipa (mirip PipeSpawner di Unity).
export class Pipes {
  readonly group: Phaser.Physics.Arcade.Group; // dipakai scene untuk cek tabrakan
  private timer: Phaser.Time.TimerEvent;
  private pairs: PipePair[] = [];

  constructor(
    private scene: Phaser.Scene,
    private groundTop: number,
  ) {
    // Semua pipa di group ini: tanpa gravitasi, otomatis jalan ke kiri.
    this.group = scene.physics.add.group({
      allowGravity: false,
      velocityX: PIPE_SPEED,
    });

    // Mirip InvokeRepeating: panggil spawn berkala.
    this.timer = scene.time.addEvent({
      delay: PIPE_INTERVAL,
      loop: true,
      callback: () => this.spawn(),
    });
  }

  // Hapus pipa yang sudah keluar layar kiri (mirip Destroy(gameObject)).
  update() {
    this.pairs = this.pairs.filter((pair) => {
      if (this.rightEdge(pair) >= 0) return true;
      pair.top.destroy();
      pair.bottom.destroy();
      return false;
    });
  }

  // True sekali saja untuk tiap pasang pipa yang baru dilewati.
  checkPassed(birdX: number) {
    const pair = this.pairs.find((p) => !p.passed && this.rightEdge(p) < birdX);
    if (!pair) return false;
    pair.passed = true;
    return true;
  }

  stop() {
    this.timer.remove();
    this.group.setVelocityX(0);
  }

  private spawn() {
    // Acak posisi atas celah, sisanya tinggal dihitung.
    const gapTop = Phaser.Math.Between(
      PIPE_MIN_HEIGHT,
      this.groundTop - PIPE_GAP - PIPE_MIN_HEIGHT,
    );

    const top = this.createPipe(0, gapTop);
    const bottom = this.createPipe(gapTop + PIPE_GAP, this.groundTop);
    this.pairs.push({ top, bottom, passed: false });
  }

  // Buat satu pipa dari yStart sampai yEnd, tepat di luar layar kanan.
  private createPipe(yStart: number, yEnd: number) {
    const height = yEnd - yStart;
    const x = this.scene.scale.width + PIPE_WIDTH / 2;
    const pipe = this.scene.add.rectangle(x, yStart + height / 2, PIPE_WIDTH, height, 0x4caf50);
    this.group.add(pipe); // masuk group = otomatis dapat body
    return pipe;
  }

  private rightEdge(pair: PipePair) {
    return pair.top.x + PIPE_WIDTH / 2;
  }
}
