import * as Phaser from 'phaser';

const HEIGHT = 46;
const NORMAL_COLOR = 0x24465a;
const HOVER_COLOR = 0xe8674f;

// Menu button: kotak + tulisan, mirip UI Button di Unity.
export class Button extends Phaser.GameObjects.Container {
  private label: Phaser.GameObjects.Text;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    text: string,
    onClick: () => void,
    width = 260,
  ) {
    super(scene, x, y);
    const box = scene.add.rectangle(0, 0, width, HEIGHT, NORMAL_COLOR, 0.9);
    this.label = scene.add
      .text(0, 0, text, { fontSize: '20px', color: '#ffffff' })
      .setOrigin(0.5);
    this.add([box, this.label]);
    this.setDepth(2);
    scene.add.existing(this);

    // A click = tekan DAN lepas di tombol yang sama.
    let isPressed = false;
    box.setInteractive({ useHandCursor: true });
    box.on('pointerover', () => box.setFillStyle(HOVER_COLOR, 0.95));
    box.on('pointerout', () => {
      isPressed = false;
      box.setFillStyle(NORMAL_COLOR, 0.9);
    });
    box.on('pointerdown', () => (isPressed = true));
    box.on('pointerup', () => {
      if (!isPressed) return;
      isPressed = false;
      onClick();
    });
  }

  setLabel(text: string) {
    this.label.setText(text);
  }
}
