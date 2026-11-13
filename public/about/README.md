# Foto untuk halaman About PROONS

Taruh foto di folder berikut dengan nama dasar yang tepat. Ekstensi yang didukung: .jpg, .jpeg, .png, .webp, .avif (termasuk huruf besar). Contoh: `hero/portability.jpg`.

Tidak perlu edit kode. Setelah menambah foto, Vite biasanya memperbarui preview otomatis. Jika belum muncul di drive eksternal, restart `npm run dev`. Untuk website produksi, jalankan build ulang.

| Folder | Nama file (tanpa ekstensi) | Isi / acuan PDF | Rasio yang disarankan |
| --- | --- | --- | --- |
| hero/ | portability | Close-up tali apron diikat, halaman 6 kiri | 3:4 |
| hero/ | texture | Detail apron Truffle, halaman 6 tengah | 3:4 |
| hero/ | color | Apron Pomegranate dilihat dari belakang, halaman 6 kanan | 3:4 |
| story/ | portrait | Apron digantung / foto vertikal, halaman 9 kiri | 3:4 |
| story/ | workspace | Dua orang memakai apron saat bekerja, halaman 9 kanan | 16:9 |
| features/ | portability | Detail tali/portabilitas, halaman 11 | 4:5 |
| features/ | texture | Tekstur bahan dan detail apron, halaman 11 | 4:5 |
| features/ | light-cool | Apron saat digunakan, halaman 11 | 4:5 |
| features/ | playful-color | Koleksi / variasi warna, halaman 11 | 4:5 |

Pilih satu ekstensi per nama slot. Placeholder otomatis muncul bila foto belum ada atau gagal dimuat. Foto menggunakan object-fit: cover; atur `position` dalam `src/aboutContent.js` jika titik fokus perlu digeser. Tidak ada foto dari referensi brand lain yang disalin.
