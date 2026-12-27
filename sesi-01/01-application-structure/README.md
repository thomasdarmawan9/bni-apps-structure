# 01 · Application Structure

| Slide | Contoh | Before | After |
| --- | --- | --- | --- |
| 4–5, 9–11 | [Express](code-contoh-express/) | Folder berdasarkan layer. Controller menghitung biaya dan fitur transfer membaca bentuk tabel akun. | Folder berdasarkan fitur. Route memetakan HTTP, service menjalankan use case, policy menghitung biaya. Fitur accounts menyediakan kontrak publik `hasFunds(accountId, total)`. |
| 6–8 | [React](code-contoh-react/) | Satu komponen fetch, mengurus aksi form, menyimpan daftar hasil dan total, lalu merender semuanya. | Feature container mengatur filter dan menghubungkan hook dengan komponen presentasional. `Panel` menerima `title` dan `children` sehingga bisa dipakai untuk form maupun daftar. |
| 9–11, 19 | [Spring Boot](code-contoh-spring-boot/) | Controller membuat repository konkret, membaca skema akun, dan menjalankan aturan biaya serta saldo. | Struktur per capability. Use case menerima port melalui constructor, domain menghitung penawaran, dan adapter memegang data akun. |
| 11 | [Batas transaksi](code-contoh-transaction/) | Gagal menulis ledger meninggalkan transfer yang sudah tersimpan. | Use case mengelompokkan kedua perubahan dalam unit of work. Controller menerjemahkan kegagalan menjadi 503. |

## Express · struktur modul, kontrak publik dan batas layer

```powershell
npm run demo -- express
npm run express -- before 3000
```

Dari terminal kedua, coba permintaan berikut. Setelah itu hentikan server dengan Ctrl+C dan jalankan `npm run express -- after 3000`. Ulangi permintaannya.

```powershell
$body = @{ accountId = 'A-100'; amount = 50000 } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:3000/transfers/quote -ContentType 'application/json' -Body $body
```

Kedua versi mengembalikan `amount: 50000`, `fee: 2500`, dan `total: 52500`. Demo otomatis juga mencoba nominal string, nol, dan saldo kurang. Lihat [before/controllers/transfer.mjs](code-contoh-express/before/controllers/transfer.mjs), lalu ikuti [after/features/transfers](code-contoh-express/after/features/transfers/) dari `routes.mjs` ke `service.mjs` dan `policy.mjs`. Perubahan dari row database simulasi ke `Map` terlihat di [repository akun](code-contoh-express/after/features/accounts/repository.mjs). Route tetap menerima kontrak HTTP yang sama.

## React · composition dan data flow

```powershell
npm run react
```

1. Buka [localhost:5173](http://localhost:5173/) dan pilih **Before**. Dua baris awal berjumlah Rp125.000.
2. Isi **Filter penerima** dengan `Nadia`. Hasil menyisakan satu baris dan total Rp50.000.
3. Tambah penerima `Nadia Putri` dengan nominal `10000`. Filter tetap aktif dan total menjadi Rp60.000.
4. Pilih **After** dan ulangi. Perpindahan versi memuat ulang data contoh, jadi kedua versi bisa dimulai dari kondisi yang sama.

Bandingkan [komponen before](code-contoh-react/src/before.jsx) dengan [feature container after](code-contoh-react/src/after/TransferFeature.jsx). Aksi pengguna mengubah state sumber. Daftar yang terlihat dan totalnya dihitung dari state tersebut ketika render. Form menangani inputnya sendiri dan mengirim data saat submit, sementara list menerima data dan callback melalui props.

## Spring Boot · profil before dan after

```powershell
mvn -f sesi-01/01-application-structure/code-contoh-spring-boot/pom.xml test
mvn -f sesi-01/01-application-structure/code-contoh-spring-boot/pom.xml spring-boot:run '-Dspring-boot.run.profiles=before'
```

Kirim payload Express ke `http://127.0.0.1:8080/transfers/quote`. Matikan server, lalu jalankan perintah yang sama dengan `'-Dspring-boot.run.profiles=after'`. Tanpa profil, aplikasi memilih after.

Bandingkan [paket before](code-contoh-spring-boot/src/main/java/id/lab/transfer/before/) dan [paket after](code-contoh-spring-boot/src/main/java/id/lab/transfer/after/). `TransferQuoteController` memproses format input dan memetakan status HTTP. `QuoteTransfer` menggunakan port `AvailableBalance` dan memanggil aturan domain. Pengujian menjalankan kontrak HTTP yang sama terhadap kedua profil, ditambah pengujian use case dengan port palsu.

## Batas transaksi dan error mapping

```powershell
npm run demo -- transaction
```

Kedua versi mengembalikan 201 untuk `T-1` dan 503 untuk `T-2` ketika penulisan ledger gagal. Cek bagian `store`. Sebelum refactoring, `T-2` tersimpan sebagai transfer tanpa entri ledger. Sesudah refactoring, kedua penyimpanan hanya berisi `T-1`. Unit of work di lab ini meniru transaksi secara sinkron dengan menyalin state dalam memori lalu menerapkan draft jika kedua operasi berhasil.
