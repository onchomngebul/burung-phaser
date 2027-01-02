import { getStage, LEVELS, STAGES_PER_LEVEL } from '../levels';
import { getRecords } from '../save';
import { Button } from '../ui/Button';
import { MenuScreen } from '../ui/MenuScreen';

const FIRST_BUTTON_Y = 180;
const BUTTON_GAP = 62;

// Choose a level, lalu pilih stage di layar berikutnya. Semua level terbuka.
export class LevelSelectScene extends MenuScreen {
  protected readonly title = 'SELECT LEVEL';

  constructor() {
    super('LevelSelectScene');
  }

  protected build(centerX: number) {
    const records = getRecords();
    LEVELS.forEach(({ name }, i) => {
      // Count finished stages: poin sudah mencapai target.
      const done = records[i].filter(({ points }, s) => points >= getStage(i, s).target).length;
      const label = `${i + 1}. ${name}  ${done}/${STAGES_PER_LEVEL}`;
      const open = () => this.scene.start('StageSelectScene', { levelIndex: i });
      new Button(this, centerX, FIRST_BUTTON_Y + i * BUTTON_GAP, label, open, 340);
    });
    this.addBack(centerX);
  }
}
