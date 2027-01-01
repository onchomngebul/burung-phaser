# Konsep dasar Phaser (dari kacamata Unity)

| Unity | Phaser |
|---|---|
| Scene | class turunan `Phaser.Scene` |
| `Start()` | `create()` |
| `Update()` | `update()` |
| import Asset | `preload()` |
| GameObject | `this.add.circle / sprite / text` |
| Rigidbody2D | `this.physics.add.existing(obj)` |
| Static collider | `this.physics.add.existing(obj, true)` |
| `OnCollisionEnter2D` | callback di `this.physics.add.collider` |
| `SceneManager.LoadScene` | `this.scene.start / restart` |

Yang beda: titik (0,0) ada di kiri atas, sumbu Y ke bawah. Jadi "naik" artinya velocity Y negatif.

## Perintah
- `npm install` : pasang dependency (sekali saja)
- `npm run dev` : jalankan di http://localhost:5173
- `npm run build` : cek tipe + build

## Latihan berikutnya
1. Ubah gravitasi dan `FLAP_VELOCITY`, rasakan bedanya.
2. Ganti `debug: true` di `main.ts` untuk melihat hitbox.
3. Tambah pipa yang bergerak, lalu skor.
