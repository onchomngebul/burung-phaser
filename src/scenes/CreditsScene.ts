import { MenuScreen } from '../ui/MenuScreen';

// Edit this list to change the credits.
const CREDITS = [
  'Game: onchomngebul',
  'Dibantu: Claude Code',
  'Engine: Phaser 4',
  'Tools: TypeScript + Vite',
  'Gambar: dibuat dengan kode',
  'Inspirasi: Flappy Bird (Dong Nguyen)',
  '',
  'Dibuat untuk belajar, non-komersial',
];

export class CreditsScene extends MenuScreen {
  protected readonly title = 'CREDITS';

  constructor() {
    super('CreditsScene');
  }

  protected build(centerX: number) {
    this.addPanel(centerX, 315, 350, 310);
    this.addText(centerX, 315, CREDITS.join('\n'), 15);
    this.addBack(centerX);
  }
}
