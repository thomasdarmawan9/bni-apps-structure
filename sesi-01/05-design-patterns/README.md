# 05 · Software Design Patterns

Slide 38 membagi pattern menjadi creational untuk pembuatan object, structural untuk susunan interface, dan behavioral untuk variasi perilaku serta komunikasi. Repository di slide 45 menata batas akses data. Setiap baris menunjukkan satu masalah yang bisa dicoba.

| Slide | ID demo | Before | After |
| --- | --- | --- | --- |
| 38–39 | [`factory`](code-contoh-factory/) | Caller menangani pilihan kanal dan detail konstruksi. | Factory membuat notifier yang memenuhi kontrak `send`. Coba kanal email dan SMS. |
| 38 | [`builder`](code-contoh-builder/) | Caller mengisi object struk dan default secara langsung. | Builder menetapkan default, memvalidasi field wajib, dan menghasilkan snapshot immutable. |
| 38, 40 | [`singleton`](code-contoh-singleton/) | Array audit global menyimpan perubahan sepanjang proses. | Composition root menginjeksikan satu resource audit per aplikasi. Dua aplikasi yang dibuat di proses yang sama punya state terpisah. |
| 38, 41 | [`adapter`](code-contoh-adapter/) | Use case memahami skema respons dan error SDK. | Adapter menerjemahkan field serta error not-found ke kontrak `find`. Coba ID terdaftar dan tidak terdaftar. |
| 38, 42 | [`facade`](code-contoh-facade/) | Caller mengetahui urutan akun, quote, dan format receipt. | Facade menyediakan operasi `preview`; aturan masing-masing subsystem tetap terpisah. |
| 38, 43 | [`strategy`](code-contoh-strategy/) | Masking memilih variasi dengan cabang di dalam eksekusi. | Boundary memilih strategi berdasarkan mode dan menyuntikkannya ke context. Coba mode `partial` dan `full`. |
| 38, 44 | [`observer`](code-contoh-observer/) | Subject memanggil view dan audit secara langsung. | Subject memberi notifikasi ke subscriber terdaftar. Subscriber dapat berhenti menerima event lewat `unsubscribe`. |
| 45 | [`repository`](code-contoh-repository/) | Laporan mengetahui kolom penyimpanan dan kode status. | Use case memakai `listPending`, sementara adapter melakukan seleksi dan mapping row. |

```powershell
npm run demo -- factory
npm run demo -- builder
npm run demo -- singleton
npm run demo -- adapter
npm run demo -- facade
npm run demo -- strategy
npm run demo -- observer
npm run demo -- repository
```

Bandingkan biaya pattern dan versi langsung. Factory atau Builder masuk akal saat bentuk konstruksi berkembang. Strategy berguna saat algoritme berubah independen dan dipilih saat runtime. Observer memakai notifikasi sinkron dalam proses, sehingga urutan dan kegagalan callback memengaruhi eksekusinya. Bandingkan dengan event-driven pada bab 4 yang punya antrean, retry, dan status pemrosesan sendiri.
