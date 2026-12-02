# Foto Media PROONS

JPG, JPEG, PNG, WebP, dan AVIF didukung. Pakai satu ekstensi untuk setiap nama. Tidak perlu edit kode untuk menambah foto. Restart `npm run dev` jika drive eksternal tidak mendeteksi file baru; produksi perlu build ulang.

## Video hero

`hero/hero.mp4` adalah video yang sebelumnya menjadi hero About, sekarang tampil paling atas di halaman Media. Ukuran hero mengikuti About, dengan caption “Event” dan tombol panah turun ke artikel event. `hero/hero-poster.jpg` adalah gambar pembukanya dan otomatis dioptimalkan menjadi WebP. Video berulang tanpa suara, dengan tombol play/pause. Jika Reduce Motion aktif, tekan play untuk mulai.

## Artikel event (draft halaman 13)

Event terdaftar: `proons-on-the-table`, `proons-at-aira`, dan `katak-beradik`. Untuk menambahkan event berikutnya, buat entry baru di array `mediaUpdates` pada `src/mediaContent.js` dengan `id` unik, judul, metadata/deskripsi yang sudah disetujui, dan tiga slot cover. Buat folder dengan `id` yang sama di `events/`. Tahun, kategori, dan deskripsi yang kosong tidak ditampilkan. Gunakan `**nama**` pada paragraf untuk penekanan nama dalam deskripsi.

Folder: `events/proons-on-the-table/`

- `poster.jpg` — poster event / foto portrait kiri, disarankan 3:4.
- `venue.jpg` — suasana lokasi / meja event, disarankan 16:9.
- `kitchen.jpg` — suasana memasak / detail makanan di kanan, disarankan 3:4.

Nama boleh memakai ekstensi lain yang didukung. Artikel dan metadata di `src/mediaContent.js`. Tidak ada form langganan email pada fase ini.

Untuk PROONS AT AIRA, gunakan susunan nama yang sama di `events/proons-at-aira/`. Lihat README pada folder event tersebut.

Untuk Katak Beradik, tambahkan foto ke `events/katak-beradik/` dengan susunan nama yang sama. Placeholder tetap tampil sampai foto diisi.

### Foto tambahan per event

Tiga foto di atas tetap menjadi satu cover di slide pertama. Tambahkan foto lain ke `events/proons-on-the-table/gallery/` dengan nama `01.jpg`, `02.jpg`, `03.jpg`, dst. Foto otomatis diurutkan berdasarkan angka dan tampil sebagai slide berikutnya. Untuk event baru, gunakan `events/{event-id}/gallery/` sesuai `id` di `src/mediaContent.js`.

Galeri bisa digeser horizontal dengan touch/trackpad, tombol panah, atau tombol keyboard Left/Right saat galeri fokus. Tidak ada autoplay atau pengulangan tanpa batas. Foto portrait dan landscape mempertahankan proporsinya. Tombol navigasi hanya muncul jika ada foto tambahan. Deskripsi tetap di bawah galeri dan tombol Portfolio berada setelah deskripsi.

## Portfolio / Our Clients (draft halaman 15–16)

Folder per brand:

- `clients/houm/`
- `clients/brookland-coffee/`
- `clients/supagetti/`
- `clients/koufuku/`
- `clients/the-5th-bell/`

Untuk brand baru, tambahkan `id` folder dan nama tampilnya ke `mediaClients` di `src/mediaContent.js`. Foto tambahan untuk brand yang sudah terdaftar tidak perlu edit kode.

Di setiap folder:

- `cover.jpg` — foto cover di grid kolom vertikal looping. Disarankan portrait 4:5; cover diisi penuh dan crop tengah menyesuaikan viewport, sedangkan detail mempertahankan rasio asli. Jika tidak ada, foto bernomor pertama dipakai.
- `01.jpg`, `02.jpg`, `03.jpg`, dst. — foto untuk panel detail brand, otomatis diurutkan menurut angka. Tidak ada batas jumlah foto. Rasio asli dipertahankan di detail; foto portrait dan landscape boleh dicampur.

Placeholder muncul selama foto belum ada. Nomor placeholder bukan klaim jumlah foto sebenarnya. Jika baru cover yang tersedia, cover juga tampil di panel detail. Jangan gunakan nama file `._*` (metadata macOS).
