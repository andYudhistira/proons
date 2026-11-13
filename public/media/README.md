# Foto Media PROONS

JPG, JPEG, PNG, WebP, dan AVIF didukung. Pakai satu ekstensi untuk setiap nama. Tidak perlu edit kode untuk menambah foto. Restart `npm run dev` jika drive eksternal tidak mendeteksi file baru; produksi perlu build ulang.

## Artikel event (draft halaman 13)

Folder: `events/proons-on-the-table/`

- `poster.jpg` — poster event / foto portrait kiri, disarankan 3:4.
- `venue.jpg` — suasana lokasi / meja event, disarankan 16:9.
- `kitchen.jpg` — suasana memasak / detail makanan di kanan, disarankan 3:4.

Nama boleh memakai ekstensi lain yang didukung. Artikel dan metadata di `src/mediaContent.js`. Tidak ada form langganan email pada fase ini.

## Portfolio / Our Clients (draft halaman 15–16)

Folder per brand:

- `clients/houm/`
- `clients/brookland-coffee/`
- `clients/supagetti/`

Di setiap folder:

- `cover.jpg` — foto cover di grid kolom vertikal looping. Disarankan portrait 4:5; cover diisi penuh dan crop tengah menyesuaikan viewport, sedangkan detail mempertahankan rasio asli. Jika tidak ada, foto bernomor pertama dipakai.
- `01.jpg`, `02.jpg`, `03.jpg`, dst. — foto untuk panel detail brand, otomatis diurutkan menurut angka. Tidak ada batas jumlah foto. Rasio asli dipertahankan di detail; foto portrait dan landscape boleh dicampur.

Placeholder muncul selama foto belum ada. Nomor placeholder bukan klaim jumlah foto sebenarnya. Jika baru cover yang tersedia, cover juga tampil di panel detail. Jangan gunakan nama file `._*` (metadata macOS).
