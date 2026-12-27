# Panduan Peserta · BNI Apps Structure

Mulai dari clone repo, bandingkan **Before** dan **After** di kedua sesi, lalu gunakan latihan Sesi 2 sebagai acuan untuk satu fitur di project ALP kamu.

- [Clone dan instalasi](#clone-dan-instalasi)
- [Coba Sesi 1](#coba-sesi-1)
- [Coba Sesi 2](#coba-sesi-2)
- [Terapkan ke project ALP](#terapkan-ke-project-alp)
- [Bukti untuk review](#bukti-untuk-review)

## Clone dan instalasi

Siapkan Git, browser, dan Node.js 22.12+ dengan npm. Untuk jalur Spring Boot, siapkan JDK 17+ dan Maven 3.9. Periksa versi dari terminal dengan `git --version`, `node --version`, dan `npm --version`. Jalur Java juga memakai `java -version` dan `mvn -v`.

```sh
git clone https://github.com/thomasdarmawan9/bni-apps-structure.git
cd bni-apps-structure
npm ci
```

Buka folder `bni-apps-structure` di editor. Jalankan semua perintah repo latihan dari folder ini. Bila panduan meminta terminal kedua, buka terminal baru di folder yang sama. Gunakan **Ctrl+C** di terminal yang menjalankan server saat akan mengganti versi atau backend.

## Coba Sesi 1

### 1. Bandingkan struktur backend dari terminal

```sh
npm run demo -- --list
npm run demo -- express before
npm run demo -- express after
```

Kedua versi memberi HTTP 200 untuk nominal Rp50.000, dengan biaya Rp2.500 dan total Rp52.500. Cek juga nominal string yang menghasilkan 400, serta nominal nol dan saldo kurang yang masing-masing menghasilkan 422. Telusuri [controller Before](sesi-01/01-application-structure/code-contoh-express/before/controllers/transfer.mjs) lalu [fitur After](sesi-01/01-application-structure/code-contoh-express/after/features/transfers/) untuk melihat lokasi validasi HTTP, perhitungan biaya, dan pengecekan saldo.

Jalankan contoh berikut untuk melihat perbedaan desain di bab lain. Tanpa argumen versi, setiap perintah menjalankan Before dan After secara berurutan.

| Perintah | Yang diamati |
| --- | --- |
| `npm run demo -- srp` | Before menggabungkan validasi, penyimpanan, dan notifikasi. After mendelegasikannya dari use case. |
| `npm run demo -- layered` | Telusuri pemetaan request DTO ke input use case dan pemisahan akses data. |
| `npm run demo -- event-driven` | Before mengembalikan `NOTIFIED`. After mengembalikan `QUEUED`, lalu memproses retry dan duplikasi. |
| `npm run demo -- strategy` | Hasil masking bisa dibandingkan ketika cabang logika diubah menjadi strategi yang dipilih saat runtime. |

Gunakan `npm run demo -- --all` untuk menjalankan seluruh contoh CLI. [Peta Sesi 1](README.md#peta-proyek-sesi-1) menghubungkan setiap topik dengan kode dan penjelasannya.

### 2. Coba komposisi React di browser

```sh
npm run react
```

1. Buka [React Sesi 1](http://localhost:5173/) dan pilih **Before**. Daftar awal berjumlah Rp125.000.
2. Isi **Filter penerima** dengan `Nadia`. Total hasil menjadi Rp50.000.
3. Tambah penerima `Nadia Putri` dengan nominal `10000`. Filter tetap aktif dan total hasil menjadi Rp60.000.
4. Pilih **After** dan ulangi. Perpindahan versi memuat ulang data contoh sehingga kedua percobaan dimulai dari data awal yang sama.

Bandingkan [komponen Before](sesi-01/01-application-structure/code-contoh-react/src/before.jsx) dengan [feature container After](sesi-01/01-application-structure/code-contoh-react/src/after/TransferFeature.jsx). Cari tempat state sumber disimpan dan tempat total hasil dihitung.

### 3. Kirim request HTTP sendiri

Pilih jalur yang ingin dicoba. Jalankan perintah pada kolom **Before**, kirim request, hentikan server, lalu jalankan perintah pada kolom **After** dan ulangi request yang sama.

| Backend | Before | After | Port |
| --- | --- | --- | --- |
| Express | `npm run express -- before 3000` | `npm run express -- after 3000` | 3000 |
| Spring Boot | `mvn -f sesi-01/01-application-structure/code-contoh-spring-boot/pom.xml spring-boot:run "-Dspring-boot.run.profiles=before"` | `mvn -f sesi-01/01-application-structure/code-contoh-spring-boot/pom.xml spring-boot:run "-Dspring-boot.run.profiles=after"` | 8080 |

Di terminal kedua, kirim `POST /transfers/quote` dengan `{"accountId":"A-100","amount":50000}`. Pakai port 8080 pada contoh di bawah jika memilih Spring Boot.

PowerShell

```powershell
$body = @{ accountId = 'A-100'; amount = 50000 } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:3000/transfers/quote -ContentType 'application/json' -Body $body
```

Shell macOS atau Linux

```sh
curl -i http://127.0.0.1:3000/transfers/quote -H 'Content-Type: application/json' --data '{"accountId":"A-100","amount":50000}'
```

Cocokkan hasil dengan `amount: 50000`, `fee: 2500`, dan `total: 52500`. Jalankan `npm test` untuk tes otomatis Node dari kedua sesi. Untuk kontrak Spring Boot Sesi 1, jalankan `mvn -f sesi-01/01-application-structure/code-contoh-spring-boot/pom.xml test`. [Panduan Application Structure](sesi-01/01-application-structure/README.md) menautkan struktur kode kedua backend.

## Coba Sesi 2

Sesi 2 memakai Inventaris Perlengkapan, satu fitur dummy dengan operasi daftar dan tambah. Pilih Express + SQLite atau Spring Boot + H2. Pakai backend yang sama untuk perbandingan Before dan After.

### 1. Jalankan backend Before dan frontend

Di terminal pertama, jalankan satu perintah sesuai backend pilihan.

| Backend | Perintah Before |
| --- | --- |
| Express | `npm run s2:api -- before` |
| Spring Boot | `mvn -f sesi-02/alp-dummy/backend-spring/pom.xml spring-boot:run "-Dspring-boot.run.profiles=before"` |

Di terminal kedua, jalankan React.

```sh
npm run s2:web
```

Buka [GET daftar item](http://127.0.0.1:3200/api/items) untuk memastikan server hidup. Database baru menampilkan `[]`. Buka juga [Inventaris ALP](http://127.0.0.1:5174/) dan pilih **Before**.

### 2. Lakukan percobaan yang sama di kedua versi

Buka **DevTools → Network**, lalu lakukan langkah berikut. Gunakan nama baru bila nama contoh sudah pernah disimpan di database latihan.

| Aksi | Hasil yang dicari |
| --- | --- |
| Simpan `Kabel HDMI` | POST 201 dengan `id` dan `name`. GET berikutnya 200 dan item muncul di daftar. |
| Kosongkan nama dan tekan **Simpan** | POST 400 dengan `code: VALIDATION_ERROR`. Pesan error muncul dan jumlah item tetap. |
| Simpan nama yang sama dengan kapitalisasi berbeda, misalnya `kabel hdmi` | POST 409 dengan `code: DUPLICATE_ITEM`. Hanya ada satu item untuk nama itu. |
| Reload halaman | GET 200 dan item yang disimpan tadi tetap tampil. |

Hentikan backend **Before** dengan Ctrl+C, lalu mulai backend **After** yang sesuai. React dapat tetap berjalan.

| Backend | Perintah After |
| --- | --- |
| Express | `npm run s2:api -- after` |
| Spring Boot | `mvn -f sesi-02/alp-dummy/backend-spring/pom.xml spring-boot:run "-Dspring-boot.run.profiles=after"` |

Pilih **After** di halaman Inventaris dan ulangi percobaan. Pilihan di halaman mengatur versi **API client React**. Perintah di terminal mengatur versi **backend**. Untuk membandingkan API client saja, ganti versi lewat halaman dengan backend yang sama. Masing-masing versi backend memakai file database latihan sendiri, jadi periksa persistensi dengan reload atau restart pada versi yang sama. [Lab 01](sesi-02/01-architecture-refactoring/README.md) menunjukkan perbedaan Controller–Service–Repository. [Lab 03](sesi-02/03-frontend-backend-integration/README.md) menunjukkan pemisahan API client.

### 3. Jalankan tes dan baca kontrak

```sh
npm run s2:test
npx playwright install chromium
npm run s2:e2e
```

Jalankan instalasi Chromium sekali sebelum E2E. Secara default, E2E menyiapkan proses Express dan React sendiri dengan database tes. Untuk Spring Boot, jalankan `mvn -f sesi-02/alp-dummy/backend-spring/pom.xml test`. Lihat [Lab 04](sesi-02/04-testing-openapi/README.md) untuk menjalankan E2E terhadap Spring Boot dan membaca contoh bukti hasilnya. Buka [OpenAPI](sesi-02/04-testing-openapi/openapi.yaml) untuk mencocokkan respons yang kamu lihat di Network.

## Terapkan ke project ALP

Lakukan langkah berikut di **repo ALP milikmu**. Pilih satu fitur yang sudah berjalan dan punya aksi daftar serta tambah. Gunakan stack, autentikasi, dan database lokal yang dipakai timmu. Sebagai contoh pemetaan, anggap project ALP kamu punya fitur reservasi ruang.

| Bagian | Inventaris dummy | Contoh di ALP reservasi ruang |
| --- | --- | --- |
| Resource | `items` di `/api/items` | `bookings` di `/api/bookings` |
| Input tambah | `{"name":"Kabel HDMI"}` | `{"roomCode":"R-101","date":"2027-01-15","slot":"09:00"}` |
| Validasi DTO | Nama berupa string, wajib diisi | Kode ruang wajib, format tanggal dan slot sesuai kontrak ALP |
| Aturan bisnis | Nama item unik tanpa membedakan kapitalisasi | Ruang yang sama dapat dipesan sekali untuk tanggal dan slot yang sama, jika itu aturan fitur kamu |
| API client dan UI | `getItems`, `createItem`, daftar item, form nama | `listBookings`, `createBooking`, daftar reservasi, form ruang/tanggal/slot |

### Lab 1 · Rekam baseline dan refactor

Masuk ke repo ALP, mulai dari versi yang bisa berjalan, lalu catat commit awal.

```sh
git status --short
git switch -c feat/alp-booking-refactor
git rev-parse --short HEAD
```

Ganti nama branch sesuai fitur. Jalankan tes yang ada dan rekam status serta payload GET dan POST dengan data uji. Gambar alur request sampai ke database, lalu pilih satu atau dua masalah konkret. Misalnya controller menjalankan query dan sekaligus memeriksa bentrok jadwal. Pindahkan aturan bentrok ke service, pindahkan query ke repository, lalu injeksikan repository ke service.

Ulangi request dan tes baseline dengan kondisi data yang setara. Catat perbedaan struktur dan pastikan status, field respons, dan aturan awal sesuai hasil yang sudah direkam. Jika perlu mengubah kontrak untuk Lab 2, lakukan perubahan itu setelah baseline refactor selesai sehingga perubahan perilaku mudah dilacak.

### Lab 2 · Dokumentasikan dan uji kontrak API

Isi endpoint matrix untuk resource ALP kamu, termasuk method, path, field input, response, dan status error. Untuk rancangan baru, GET koleksi dapat mengembalikan 200 dengan array kosong dan POST dapat mengembalikan 201 dengan ID. Gunakan 400 untuk input yang gagal validasi dan 409 bila aturan domain benar-benar menghasilkan konflik, misalnya ruang dan slot yang sudah dipesan. Sesuaikan dengan kontrak yang sudah disepakati tim.

Coba GET, POST valid, POST invalid, dan konflik yang relevan dari Postman atau curl. Cek GET sesudah POST untuk memastikan repository menyimpan data. Pakai [endpoint matrix dummy](sesi-02/02-rest-api/README.md) sebagai format catatan.

### Lab 3 · Sambungkan halaman ALP

Tempatkan fungsi HTTP di API client proyek, lalu sambungkan form dan daftar. Muat daftar saat halaman dibuka, tampilkan status pemuatan, nonaktifkan tombol saat menyimpan, dan ambil ulang daftar setelah POST berhasil. Jika server menolak input, tampilkan pesan error dan pertahankan isi daftar. Gunakan konfigurasi base URL atau proxy ALP kamu.

Di Network, cocokkan URL, method, payload, status, dan respons JSON. Rekam satu submit valid, satu submit invalid, dan satu reload yang menampilkan kembali data tersimpan.

### Lab 4 · Uji perilaku dan perbarui OpenAPI

1. **Unit** · Uji satu aturan bisnis, seperti penolakan ruang yang sudah dipesan. Pakai fake atau stub repository untuk mengisolasi service.
2. **Integrasi** · Uji status dan payload GET/POST dengan database uji proyek. Sertakan input yang gagal dan cek data sesudah POST.
3. **E2E** · Uji submit valid, error invalid, dan reload dari browser. Catat bukti aktual dan hasilnya.
4. **OpenAPI** · Salin pola [OpenAPI dummy](sesi-02/04-testing-openapi/openapi.yaml) ke dokumentasi ALP. Sesuaikan path, schema, status, dan contoh JSON dengan hasil pengujian ALP.

## Bukti untuk review

Gunakan daftar berikut untuk menyiapkan catatan atau deskripsi pull request ALP.

- [ ] Nama fitur, branch, commit awal, dan commit hasil refactor.
- [ ] Diagram dependensi Before/After dan alasan memilih refactor.
- [ ] Endpoint matrix serta contoh payload dan status aktual untuk skenario valid, invalid, dan konflik yang relevan.
- [ ] Bukti Network untuk submit berhasil, submit ditolak, serta reload yang menampilkan data tersimpan.
- [ ] Perintah tes, hasil unit/integrasi/E2E, dan tautan OpenAPI di repo ALP.

Gunakan format ringkas berikut untuk setiap hasil pengujian.

| Skenario | Ekspektasi | Aktual | Hasil |
| --- | --- | --- | --- |
| POST reservasi valid | 201, respons berisi ID | Isi status dan contoh JSON dari tes ALP | Lulus / Gagal |
| POST reservasi dengan input invalid | Error sesuai kontrak ALP | Isi status dan pesan aktual | Lulus / Gagal |
| Reload daftar setelah submit valid | Reservasi baru terlihat | Isi hasil GET dan catatan UI | Lulus / Gagal |
