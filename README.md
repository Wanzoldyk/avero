# AVERO — AI Motion Studio

Fondasi Web App + PWA untuk studio produksi video edukasi 2D Motion Graphics.

## Teknologi
- React
- TypeScript
- Vite
- vite-plugin-pwa

## Menjalankan di komputer atau lingkungan pengembangan
```bash
npm install
npm run dev
```

## Memeriksa build produksi
```bash
npm run build
npm run preview
```

## Deploy Cloudflare Pages
Build command: `npm run build`  
Build output directory: `dist`

## Status fondasi
Sudah tersedia:
- Dashboard awal AVERO.
- Navigasi modul studio (kerangka antarmuka).
- Contoh editor scene dan timeline yang dapat diedit.
- Pengaturan nama scene dan durasi pada demo.
- Konfigurasi PWA dasar.

Belum tersedia dan harus dibangun serta diuji bertahap:
- Backend AI dan koneksi provider.
- AI research, script, storyboard, dan generator grafis.
- Motion engine produksi.
- Editor grafis penuh.
- Audio studio dan TTS.
- Rendering dan ekspor MP4.
- Penyimpanan cloud dan akun pengguna.

Jangan menaruh API key di frontend. Integrasi AI harus melalui backend dengan secret yang disimpan aman.
