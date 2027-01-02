import * as Phaser from 'phaser';
import { addCoin, getCoins } from '../save';
import { drawCoin } from './Coins';

const ICON_RADIUS = 9;

// Shows all saved coins: ikon + jumlah. Dipakai di game dan menu.
export class CoinCounter {
  private text: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    const icon = scene.add.graphics({ x, y }).setDepth(2);
    drawCoin(icon, ICON_RADIUS);
    this.text = scene.add
      .text(x + 18, y, `${getCoins()}`, { fontSize: '18px', color: '#ffffff' })
      .setOrigin(0, 0.5)
      .setShadow(1, 1, '#00000099', 3)
      .setDepth(2);
  }

  // Saved right away, jadi koin tidak hilang walau kalah.
  increase() {
    this.text.setText(`${addCoin()}`);
  }
}
