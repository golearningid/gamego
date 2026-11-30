# Juragan Copywriting: UMKM Tycoon — Versi Live Kelas

Game pelatihan copywriting UMKM dengan **mode kelas live** seperti Wayground/Quizizz:

- Peserta membuka link, mengisi **kode kelas 6 digit** dan **nama**, lalu menunggu di ruang tunggu.
- Admin menekan **Mulai Balapan**, dan semua peserta otomatis masuk ke game.
- Di layar admin, setiap peserta tampil sebagai **mobil balap** yang maju setiap kali menjawab benar. Jalurnya otomatis berpindah sesuai peringkat omzet, jadi terlihat saat ada yang menyalip.
- Di akhir game, peserta melihat **peringkat kelas dari teratas sampai terakhir**, yang terus diperbarui secara live.
- Admin bisa menutup sesi untuk menampilkan **podium juara**, mengunduh peringkat sebagai CSV, dan mengeluarkan peserta.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Halaman game untuk peserta |
| `admin.html` | Panel admin (login, buat sesi, pantau balapan) |
| `config.js` | URL dan kunci Supabase |
| `setup.sql` | Skrip pembuat tabel database, dijalankan sekali |

## Langkah 1: Siapkan database Supabase

1. Buka project Supabase kamu, lalu buka **SQL Editor** dan pilih **New query**.
2. Tempel **seluruh isi `setup.sql`**, lalu klik **Run**.
3. Buka **Authentication → Users → Add user → Create new user**. Isi email dan password admin, lalu centang **Auto Confirm User**.
4. Kembali ke SQL Editor dan jalankan perintah berikut (ganti emailnya dengan email admin tadi):
   ```sql
   insert into public.jc_admins (email) values ('emailkamu@gmail.com');
   ```

## Langkah 2: Upload ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `juragan-copywriting`, dengan status **Public**.
2. Klik **Add file → Upload files**, lalu upload keempat file di atas dan klik **Commit**.
3. Buka **Settings → Pages**. Di bagian *Build and deployment*, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu klik **Save**.
4. Tunggu 1–2 menit. Website kamu akan aktif di:
   - Peserta: `https://USERNAME.github.io/juragan-copywriting/`
   - Admin: `https://USERNAME.github.io/juragan-copywriting/admin.html`

## Cara memakai saat kelas

1. Buka halaman admin, login, ketik nama kelas, lalu klik **+ Sesi Baru**. Kode 6 digit akan muncul dalam ukuran besar.
2. Tampilkan layar admin di proyektor. Peserta membuka link (link yang disalin dari admin sudah berisi kodenya), lalu mengisi nama.
3. Setelah semua peserta masuk ruang tunggu, klik **▶ Mulai Balapan**.
4. Kalau sudah selesai, klik **■ Tutup Sesi & Umumkan Juara** untuk menampilkan podium.

## Catatan

- Kunci `sb_publishable_…` di `config.js` memang dirancang untuk dipasang di website publik. Keamanan dijaga oleh aturan RLS: peserta hanya bisa mengubah skornya sendiri (memakai token rahasia), dan hanya email yang terdaftar di `jc_admins` yang bisa membuat atau menutup sesi.
- **Jangan pernah** memasukkan kunci `service_role` atau `sb_secret_…` ke file mana pun.
- Kalau peserta me-refresh halaman, ia tetap tercatat sebagai peserta yang sama, tetapi game-nya mulai lagi dari Stage 1.
- Tombol "Latihan sendiri tanpa kode kelas" tetap bisa dipakai tanpa database.
