# 02 · SOLID Principles

Gunakan lima pertanyaan review di slide 13 untuk memilih perubahan yang menyelesaikan masalah yang terlihat di kode.

| Slide | ID demo | Before | After | Percobaan |
| --- | --- | --- | --- | --- |
| 14 | [`srp`](code-contoh-srp/) | Handler memiliki alasan perubahan dari aturan input, penyimpanan, dan notifikasi. | Use case mengoordinasikan policy, repository, dan notifier. | Ganti formatter notifikasi di wiring. Transfer yang disimpan tetap sama. |
| 15 | [`ocp`](code-contoh-ocp/) | Kanal baru membutuhkan cabang di fungsi kalkulasi. | Kalkulator menerima kebijakan biaya yang dapat ditambah dari wiring. | Pasang policy 10%. Total Rp50.000 menjadi Rp55.000 tanpa mengedit kalkulator. |
| 16 | [`lsp`](code-contoh-lsp/) | Penyimpanan read-only menawarkan `save` tetapi selalu melempar error. | Kontrak baca dan tulis memisahkan kemampuan. Caller yang menyimpan menerima writer. | Uji kontrak menunjukkan kegagalan `saveUsing` dengan read-only versi before. |
| 17 | [`isp`](code-contoh-isp/) | Summary bergantung pada kontrak dengan read, save, dan delete. | Summary menerima kontrak reader sesuai kebutuhannya. | Sediakan fake dengan `read` saja seperti contoh after. |
| 18–19 | [`dip`](code-contoh-dip/) | Use case mengimpor operasi ledger dan memetakan format vendor. | Use case menentukan port `find`. Adapter menangani skema, dan composition root menyuntikkan adapter lewat factory. | Jalankan use case dengan fake port. Bandingkan dengan constructor injection di [Spring Boot](../01-application-structure/README.md#spring-boot--profil-before-dan-after). |

```powershell
npm run demo -- srp
npm run demo -- ocp
npm run demo -- lsp
npm run demo -- isp
npm run demo -- dip
npm test
```

LSP memeriksa apakah pengganti memenuhi janji perilaku sebuah kontrak. ISP memeriksa apakah kontrak yang dilihat konsumen berisi operasi yang dipakainya. DIP mengatur arah dependensi kode. Constructor dan factory injection merangkai implementasi yang memenuhi port.
