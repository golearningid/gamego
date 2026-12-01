# Juragan Copywriting: UMKM Tycoon — Insan Asia (versi live kelas)

Game pelatihan copywriting UMKM untuk dimainkan bersama di kelas, seperti Wayground/Quizizz.

## Fitur

- **Masuk sebagai Peserta atau Admin** dari halaman awal game.
- **Admin membuat room sendiri.** Setiap room punya kode kelas 6 digit, lalu admin memantau peserta secara live.
- **Ruang tunggu dengan pilihan karakter.** Ada 8 karakter orisinal (Pak Juragan, Mbak Hijab, Chef Bakso, Mas Kurir, Kak Kreator, Si Oyen, Robo Admin, Astro Cuan).
- **Balapan live di layar admin.** Setiap peserta tampil dengan karakternya di atas kart, maju setiap kali menjawab benar, dan pindah jalur sesuai peringkat.
- **Pengaturan room oleh admin** (langsung berlaku di HP peserta):
  - 6 tema warna: Ungu Kaca, Biru Samudra, Hijau Segar, Jingga Senja, Malam Elegan, Pink Pastel
  - Musik ruang tunggu dan musik balapan: Santai, Semangat, Balapan, Gamelan ceria, atau lagu mp3 sendiri
  - Waktu per soal Stage 1: 10, 15, 20, atau 30 detik
  - Peringkat live di HP peserta: tampil atau disembunyikan
  - Musik di HP peserta: nyala atau mati (bawaannya mati, supaya kelas tidak ramai)
- **Peringkat akhir dari teratas sampai terakhir**, podium juara, dan tombol unduh CSV.

## Isi file

| File | Fungsi |
|---|---|
| `index.html` | Halaman game (peserta + pintu masuk admin) |
| `admin.html` | Panel admin (room, pengaturan, balapan live) |
| `shared.js` | Tema, karakter, dan mesin musik |
| `theme.css` | Tampilan kaca glossy dan logo |
| `config.js` | URL dan kunci Supabase |
| `logo.png`, `logo-mark.png` | Logo Insan Asia (transparan) dan ikon tab browser |
| `musik/` | Tempat menaruh lagu mp3 sendiri (opsional) |
| `setup.sql` | Skrip database (sudah diterapkan di project `gogame`) |

## Upload ke GitHub

1. Buka repository kamu, lalu klik **Add file → Upload files**.
2. Seret **semua file dan folder di atas** sekaligus, termasuk folder `musik`. Semua file harus berada langsung di halaman utama repository, bukan di dalam subfolder lain. Lalu klik **Commit changes**.
3. Pastikan **Settings → Pages** memakai branch `main`, folder `/ (root)`.
4. Tunggu 1–2 menit, lalu buka website kamu.

## Supabase

Project **gogame** sudah siap: semua tabel, pengaturan room, karakter, dan akun admin **gameonline@insanasia.id** sudah aktif. Kamu tidak perlu menjalankan apa pun.
`setup.sql` hanya dipakai kalau suatu saat kamu pindah ke project Supabase lain. Jalankan seluruh isinya di SQL Editor, lalu buat akun admin di Authentication → Users dan daftarkan emailnya:

```sql
insert into public.jc_admins (email) values ('email-admin@domain.com');
```

## Cara memakai di kelas

1. Buka website, pilih tab **Masuk sebagai Admin**, lalu login.
2. Ketik nama kelas dan klik **+ Room baru**. Kode 6 digit akan muncul dalam ukuran besar.
3. Atur tema, musik, dan waktu soal, lalu klik **Simpan pengaturan**. Klik **Putar musik di layar ini** supaya musik keluar dari speaker proyektor.
4. Peserta membuka link, memasukkan kode dan nama, lalu memilih karakter di ruang tunggu.
5. Klik **Mulai balapan**. Saat selesai, klik **Tutup room dan umumkan juara**.

## Lagu sendiri

Upload file mp3 ke folder `musik/` di GitHub, misalnya `musik/lagu-semangat.mp3`. Lalu di Pengaturan room, pilih musik **Lagu sendiri (URL mp3)** dan isi `musik/lagu-semangat.mp3`.
Pakailah lagu yang memang boleh kamu gunakan, misalnya lagu bebas royalti.
