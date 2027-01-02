import { LEVELS } from '../levels';
import { getRecords } from '../save';
import { Button } from '../ui/Button';
import { MenuScreen } from '../ui/MenuScreen';

const FIRST_BUTTON_Y = 180;
const BUTTON_GAP = 62;

// Choose a level. Semua level terbuka.
export class LevelSelectScene extends MenuScreen {
  protected readonly title = 'SELECT LEVEL';

  constructor() {
    super('LevelSelectScene');
  }

  protected build(centerX: number) {
    const records = getRecords();
    LEVELS.forEach(({ name, target }, i) => {
      const done = records[i].points >= target ? ' - selesai' : '';
      const play = () => this.scene.start('GameScene', { levelIndex: i });
      new Button(this, centerX, FIRST_BUTTON_Y + i * BUTTON_GAP, `${i + 1}. ${name}${done}`, play, 340);
    });
    this.addBack(centerX);
  }
}
