# 04 · Application Architecture Styles

| Slide | ID demo | Before | After |
| --- | --- | --- | --- |
| 30–31, 33 | [`monolith`](code-contoh-monolith/) | Penawaran transfer membaca skema storage milik akun secara langsung dalam satu aplikasi. | Accounts dan Quotes dirangkai dalam satu deployment. Quotes mengakses saldo lewat operasi publik `findBalance`. |
| 32–33, 36 | [`microservices`](code-contoh-microservices/) | Quotes memanggil Accounts secara lokal melalui aplikasi modular. | Quotes memanggil Accounts lewat HTTP. Accounts memiliki data saldo dan dapat dijalankan di proses tersendiri. |
| 34–35 | [`event-driven`](code-contoh-event-driven/) | Submit menunggu notifikasi dan mengembalikan `NOTIFIED`. | Submit memasukkan event ke antrean dan mengembalikan `QUEUED`. Consumer memprosesnya setelah caller menerima status. |

```powershell
npm run demo -- monolith
npm run demo -- microservices
npm run demo -- event-driven
```

## Coba service secara terpisah

Terminal 1 menjalankan Accounts.

```powershell
npm run services -- accounts 4101
```

Terminal 2 menjalankan Quotes.

```powershell
npm run services -- quotes 4102 http://127.0.0.1:4101
```

Terminal 3 mengirim permintaan ke Quotes dan membaca kontrak Accounts.

```powershell
$body = @{ accountId = 'A-100'; amount = 50000 } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:4102/transfers/quote -ContentType 'application/json' -Body $body
Invoke-RestMethod -Uri http://127.0.0.1:4101/accounts/A-100/balance
```

Hentikan Accounts dengan Ctrl+C lalu ulangi panggilan ke Quotes untuk melihat `503 ACCOUNTS_UNAVAILABLE`. Nyalakan kembali Accounts dan ulangi untuk melihat hasil normal Rp52.500. Demo CLI memulai satu proses anak dengan port sementara dan menutupnya setelah skenario selesai.

## Baca hasil event-driven

Event utama dikirim dua kali. Pengiriman notifikasi gagal sementara pada percobaan pertama dan berhasil di percobaan kedua. Consumer menandai event yang sudah berhasil agar pengiriman ulang dilewati. Event kedua gagal tiga kali dan masuk daftar dead-letter. Antrean contoh memakai satu consumer dan memproses event sesuai urutan masuk, termasuk retry per event. Antrean, dead-letter, dan catatan duplikasi hidup di memori proses.

## Pertimbangan keputusan dari slide 33 dan 36

Satu deployment mempermudah rilis dan transaksi. Modular monolith menambah disiplin ownership dengan biaya menjaga kontrak dan aturan import. Pemisahan proses memberi pilihan rilis serta kapasitas per layanan, sekaligus menambah kemungkinan timeout, error jaringan, dan ketidaksamaan state antarproses. Untuk menilai kebutuhan pemisahan, ukur ritme rilis dan profil beban capability, periksa kestabilan kontrak dan ownership data, serta uji monitoring, tracing, versioning dan recovery. Pada contoh ini, mengganti mode panggilan saldo menghasilkan simulasi biaya tambahan dari kegagalan jaringan.
