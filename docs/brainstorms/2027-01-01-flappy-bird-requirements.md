---
date: 2027-01-01
topic: flappy-bird-belajar-phaser
---

# Flappy Bird (latihan Phaser)

## Summary
Klon Flappy Bird kecil dengan Phaser + TypeScript yang jalan di browser secara lokal, sebagai latihan kembali ke game dev.

## Requirements
- R1. Burung jatuh karena gravitasi dan naik saat klik, tap, atau Spasi.
- R2. Pasangan pipa muncul berkala, bergerak ke kiri, dengan celah di posisi acak.
- R3. Menabrak pipa atau tanah mengakhiri permainan.
- R4. Skor bertambah satu tiap melewati satu pasang pipa, dan tampil di layar.
- R5. Setelah kalah, pemain bisa mulai ulang dengan satu klik.

## Success Criteria
- Bisa dimainkan dari awal sampai kalah lalu ulang, lewat `npm run dev`.
- Pembuatnya paham fungsi Scene, physics, input, dan collider di kodenya.

## Scope Boundaries
- Tidak ada hosting atau deploy untuk sekarang.
- Tidak ada 3D, multiplayer, monetisasi, backend, atau login.
- Aset gambar dan suara opsional, boleh bentuk sederhana dulu.

## Key Decisions
- Phaser dipilih daripada Godot: ringan di web dan enak dikerjakan lewat kode.
- Tiap project belajar punya folder sendiri di workspace GameDev.
