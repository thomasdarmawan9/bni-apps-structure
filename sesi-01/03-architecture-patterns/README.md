# 03 · Architectural Patterns

| Slide | ID demo | Before | After |
| --- | --- | --- | --- |
| 21–22 | [`layered`](code-contoh-layered/) | Presentation membaca row penyimpanan dan menghitung kelayakan. | Presentation memetakan DTO, application mengoordinasikan, domain mengecek invariant, dan data access menyuplai saldo melalui kontrak. |
| 23 | [`mvc`](code-contoh-mvc/) | Pembacaan data, pilihan respons, dan penyajian struk bercampur. | Controller menerima input, mengambil transfer dari model, lalu menyerahkannya ke view. |
| 23 | [`mvvm`](code-contoh-mvvm/) | View mengatur filter sekaligus menjalankan aturan pemilihan data. | ViewModel mengekspos state turunan dan aksi filter. View melanggan perubahan state lalu merender. |
| 24 | [`clean`](code-contoh-clean/) | Pembuatan quote tahu bentuk HTTP dan penyimpanan. | Entitas dan use case berada di `core/`. Controller, pemetaan output, dan gateway data berada di luar. |
| 25 | [`hexagonal`](code-contoh-hexagonal/) | Handler HTTP memiliki aturan registrasi dan langsung menyimpan ke map. | HTTP adapter dan event adapter dapat memanggil port masuk yang sama. Core memanggil port keluar untuk menyimpan, wired ke memory adapter. |
| 26 | [`ddd-tactical`](code-contoh-ddd-tactical/) | Batch berupa daftar yang dimutasi dan dijaga oleh aturan inline. | Rupiah menjadi value object immutable, transfer menjadi entity beridentitas, aggregate root menjaga limit dan duplikasi, dan domain service menilai kebutuhan persetujuan kedua. |
| 27 | [`bounded-context`](code-contoh-bounded-context/) | Notifikasi membaca row akun yang juga berisi data ledger. | Ledger memublikasikan referensi pemilik dan ID transfer. Notifications memetakan data itu ke model kontaknya sendiri. |

```powershell
npm run demo -- layered
npm run demo -- mvc
npm run demo -- mvvm
npm run demo -- clean
npm run demo -- hexagonal
npm run demo -- ddd-tactical
npm run demo -- bounded-context
```

Pada Layered, ikuti perubahan nama `nominal` di DTO menjadi `amount` untuk use case. Contoh memakai pemisahan ketat di batas presentation. Jika tim mengizinkan layer dilewati untuk query sederhana, catat jalur yang diizinkan. Pada MVC, coba ID yang tidak ditemukan. Pada MVVM, ikuti urutan nilai `[2, 1]` saat filter berubah dan amati cara view berhenti berlangganan. React dapat menerapkan pemisahan serupa lewat komponen dan hook.

Slide 28 mengajak memilih pola berdasarkan masalah. Layered memberi alur yang mudah ditelusuri, dengan risiko service menumpuk terlalu banyak tanggung jawab. MVC atau MVVM cocok saat state presentasi berkembang, selama controller atau ViewModel tetap fokus. Clean dan Hexagonal melindungi aturan dari perubahan framework dengan biaya mapping dan adapter. DDD cocok saat bahasa bisnis dan invariant cukup kompleks untuk dimodelkan tersendiri. Ledger dan Notifications pada lab bounded context tetap bisa tinggal dalam satu deployment.
