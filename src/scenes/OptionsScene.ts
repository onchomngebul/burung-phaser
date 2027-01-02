import { clearRecords, getShowHitbox, setShowHitbox } from '../save';
import { Button } from '../ui/Button';
import { MenuScreen } from '../ui/MenuScreen';

const BUTTON_WIDTH = 340;

const onOff = (isOn: boolean) => (isOn ? 'ON' : 'OFF');

// Settings: layar penuh, hitbox, hapus rekor.
export class OptionsScene extends MenuScreen {
  protected readonly title = 'OPTIONS';

  constructor() {
    super('OptionsScene');
  }

  protected build(centerX: number) {
    this.addFullscreen(centerX, 200);
    this.addHitbox(centerX, 270);
    this.addClearRecords(centerX, 340);
    this.addBack(centerX);
  }

  private addFullscreen(x: number, y: number) {
    const text = () => `Layar penuh: ${onOff(this.scale.isFullscreen)}`;
    const button = new Button(this, x, y, text(), () => this.scale.toggleFullscreen(), BUTTON_WIDTH);

    // Player can also leave with Esc/F11, jadi tulisannya ikut event.
    const refresh = () => button.setLabel(text());
    this.scale.on('enterfullscreen', refresh);
    this.scale.on('leavefullscreen', refresh);
    this.events.once('shutdown', () => {
      this.scale.off('enterfullscreen', refresh);
      this.scale.off('leavefullscreen', refresh);
    });
  }

  // Shows physics bodies, mirip Gizmos collider di Unity.
  private addHitbox(x: number, y: number) {
    const text = () => `Tampilkan hitbox: ${onOff(getShowHitbox())}`;
    const toggle = () => {
      setShowHitbox(!getShowHitbox());
      button.setLabel(text());
    };
    const button = new Button(this, x, y, text(), toggle, BUTTON_WIDTH);
  }

  // Needs two clicks, supaya rekor tidak terhapus tanpa sengaja.
  private addClearRecords(x: number, y: number) {
    let isSure = false;
    const click = () => {
      if (isSure) clearRecords();
      button.setLabel(isSure ? 'Rekor sudah dihapus' : 'Yakin? Klik sekali lagi');
      isSure = !isSure;
    };
    const button = new Button(this, x, y, 'Hapus high score', click, BUTTON_WIDTH);
  }
}
