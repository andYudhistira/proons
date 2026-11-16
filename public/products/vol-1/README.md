# Foto produk VOL. I

Masukkan foto produk baru ke folder sesuai warna:

- `sage-berry/`
- `truffle/`
- `pomegranate/`

Untuk mengganti foto kartu di halaman daftar Vol. 1 saja, tambahkan `cover.jpg` ke folder masing-masing warna:

- `sage-berry/cover.jpg`
- `truffle/cover.jpg`
- `pomegranate/cover.jpg`

Cover hanya dipakai pada daftar Vol. 1, dan tidak masuk ke galeri halaman detail produk. Jika cover belum ada, kartu memakai foto bernomor pertama. Ekstensi gambar lain yang didukung juga bisa dipakai, misalnya `cover.JPG` atau `cover.png`; gunakan satu file cover per warna.

Nama foto: `01.jpg`, `02.jpg`, `03.jpg`, dan seterusnya. `1.JPG` juga didukung. Format JPG, JPEG, PNG, WebP, dan AVIF diperbolehkan, termasuk ekstensi huruf besar. Pakai satu ekstensi per nomor. Foto otomatis dibaca dan diurutkan menurut angka; tidak perlu edit kode.

Foto pertama menjadi foto utama, sisanya bisa dipilih dari thumbnail. Rasio portrait 3:4 disarankan; halaman detail mempertahankan gambar utuh tanpa memotong bagian penting. Tidak ada batas jumlah foto. Bila belum diisi, tiga placeholder ditampilkan sebagai slot sementara, bukan klaim jumlah foto produk.

Foto model landing page di `public/products/models/` tetap terpisah. Foto lama tidak dipakai sebagai pengganti foto produk baru.

Restart `npm run dev` jika foto baru belum terdeteksi di drive eksternal. Produksi perlu build ulang setelah menambahkan foto.

Data warna, harga, dan deskripsi: `src/materials.js`. Detail bersama, angka ukuran, dan aftercare: `src/productContent.js`. Angka ukuran ditampilkan persis dari deck tanpa menambahkan satuan, sesuai arahan client.
