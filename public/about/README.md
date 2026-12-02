# Foto untuk halaman About PROONS

Hero About sekarang memakai **satu video selebar area tiga foto sebelumnya**:

- `hero/Proons - Quirky Video online v4.5 FINAL.mp4`: video Quirky asli, disimpan lokal dan tidak disertakan dalam build produksi.
- `hero/quirky.mp4`: versi Quirky H.264 yang dikompresi untuk hero About, dengan audio asli.
- `hero/quirky-poster.jpg`: frame awal Quirky, dioptimalkan otomatis menjadi WebP.
- Video hero sebelumnya sekarang ada di `public/media/hero/hero.mp4`, dengan poster `public/media/hero/hero-poster.jpg`, dan tampil paling atas di halaman Media.
- `hero/VIDEO HERO.mov`: sumber asli video hero Media, disimpan lokal dan tidak disertakan dalam build produksi.

Video diputar berulang dan inline di HP. Autoplay dimulai tanpa suara; tombol speaker di samping play/pause menyalakan atau mematikan audio About. Jika Reduce Motion aktif, video menunggu pengguna menekan play. Saat mengganti video asli, perbarui versi MP4 yang dikompresi dan poster terkait sebelum build. Tiga foto hero lama sudah tidak ditampilkan.

Untuk foto bagian lain, taruh di folder berikut dengan nama dasar yang tepat. Ekstensi yang didukung: .jpg, .jpeg, .png, .webp, .avif (termasuk huruf besar).

Tidak perlu edit kode. Setelah menambah foto, Vite biasanya memperbarui preview otomatis. Jika belum muncul di drive eksternal, restart `npm run dev`. Untuk website produksi, jalankan build ulang.

| Folder | Nama file (tanpa ekstensi) | Isi / acuan PDF | Rasio yang disarankan |
| --- | --- | --- | --- |
| story/ | portrait | Apron digantung / foto vertikal, halaman 9 kiri | 3:4 |
| story/ | workspace | Dua orang memakai apron saat bekerja, halaman 9 kanan | 16:9 |
| features/ | portability | Detail tali/portabilitas, halaman 11 | 4:5 |
| features/ | texture | Tekstur bahan dan detail apron, halaman 11 | 4:5 |
| features/ | light-cool | Apron saat digunakan, halaman 11 | 4:5 |
| features/ | playful-color | Koleksi / variasi warna, halaman 11 | 4:5 |

Pilih satu ekstensi per nama slot. Placeholder otomatis muncul bila foto belum ada atau gagal dimuat. Foto menggunakan object-fit: cover; atur `position` dalam `src/aboutContent.js` jika titik fokus perlu digeser. Tidak ada foto dari referensi brand lain yang disalin.
