import * as Phaser from 'phaser';
import { CLOUD_FACTOR, GROUND_TOP } from '../config';
import { LEVELS } from '../levels';
import { Clouds } from '../objects/Clouds';
import { Ground } from '../objects/Ground';
import { Scenery } from '../objects/Scenery';
import { Button } from './Button';
import { fitToBrowser, getBrowserWidth } from './fitToBrowser';

// Base class for all menu scenes: latar bergerak + judul.
// abstract = tidak dipakai langsung, harus diturunkan (sama seperti di C#).
export abstract class MenuScreen extends Phaser.Scene {
  protected abstract readonly title: string;
  private clouds?: Clouds;
  private scenery!: Scenery;
  private ground!: Ground;

  // Each menu fills its own content here.
  protected abstract build(centerX: number): void;

  create() {
    fitToBrowser(this);
    const centerX = this.scale.width / 2;
    const { speed, stormChance, sky, background, clouds, ground } = LEVELS[0];
    this.cameras.main.setBackgroundColor(sky);
    const scrollSpeed = -speed; // minus = ke kiri
    this.scenery = new Scenery(this, GROUND_TOP, scrollSpeed, background);
    this.clouds = clouds
      ? new Clouds(this, scrollSpeed * CLOUD_FACTOR, clouds, stormChance)
      : undefined;
    this.ground = new Ground(this, GROUND_TOP, scrollSpeed, ground);

    this.addText(centerX, 90, this.title, 44);
    this.build(centerX);

    // Browser size changed: susun ulang menu.
    const onResize = () => {
      if (getBrowserWidth(this) !== this.scale.width) this.scene.restart();
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => this.scale.off('resize', onResize));
  }

  update(_time: number, delta: number) {
    this.clouds?.update(delta);
    this.scenery.update(delta);
    this.ground.update(delta);
  }

  protected addText(x: number, y: number, text: string, size = 20) {
    return this.add
      .text(x, y, text, {
        fontSize: `${size}px`,
        color: '#ffffff',
        align: 'center',
        lineSpacing: 10,
      })
      .setOrigin(0.5)
      .setShadow(2, 2, '#00000099', 3)
      .setDepth(2);
  }

  // Dark box, supaya tulisan gampang dibaca.
  protected addPanel(x: number, y: number, width: number, height: number) {
    this.add.rectangle(x, y, width, height, 0x24465a, 0.85).setDepth(1);
  }

  // Back button and Esc key do the same thing.
  protected addBack(centerX: number, sceneKey = 'MenuScene') {
    const goBack = () => this.scene.start(sceneKey);
    new Button(this, centerX, 530, 'Back', goBack, 160);
    this.input.keyboard?.on('keydown-ESC', goBack);
  }
}
