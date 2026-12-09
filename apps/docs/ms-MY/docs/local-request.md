# Contoh permintaan setempat

Pasang versi Node.js dan pnpm yang ditetapkan oleh projek, kemudian jalankan `pnpm install --frozen-lockfile` dari direktori akar repositori.

## Jalankan contoh

Jalankan `pnpm mock` dalam satu terminal dan `pnpm dev:desktop` dalam terminal yang lain.

1. Buka contoh setempat pada bar sisi dan hantar permintaan yang akan berjaya. Aplikasi desktop memaparkan HTTP 200 dan respons JSON daripada pelayan olok-olok.
2. Hantar permintaan yang akan gagal. Aplikasi memaparkan HTTP 503 dan mesej ralat dalam bahasa yang dipilih.
3. Tukar bahasa melalui pemilih bahasa. Paparan respons dikemas kini dalam bahasa yang dipilih.
4. Hentikan pelayan olok-olok dan hantar semula permintaan untuk melihat ralat sambungan.

## Tetapkan port setempat

Pelayan contoh mendengar pada alamat gelung balik. Tetapkan `NEOWO_MOCK_PORT` dalam fail `.env` di direktori akar untuk menukar port bagi kedua-dua arahan.
