# 06 · Architecture review dan refactoring ALP

Contoh pengerjaan slide 46 memakai lab Express. Untuk mengerjakan tugas ALP pada proyek sendiri, pilih satu modul dan ulangi empat langkah ini.

## 1. Petakan

Sebelum refactor, controller menentukan biaya transfer. Service transfer membaca nomor akun dan saldo yang berasal dari bentuk row penyimpanan akun.

```mermaid
flowchart LR
    HTTP --> Controller
    Controller --> Service[Transfer service]
    Controller --> Fee[Aturan biaya di controller]
    Service --> Row[Row penyimpanan akun]
```

## 2. Evaluasi

Masalah utamanya adalah ownership skema akun bocor ke service transfer. Alias nama kolom dapat mengurangi perubahan call site saat skema berganti, tetapi transfer masih perlu tahu bentuk row. Kontrak `hasFunds(accountId, total)` menambah satu batas yang dapat diuji dan memberi modul akun kebebasan merombak penyimpanannya. Kontrak ini cukup untuk memeriksa satu quote. Flow transfer yang memindahkan saldo perlu operasi atomik lain.

## 3. Refactor

Route menangani format input dan status HTTP. Use case memanggil policy untuk biaya, lalu mengecek saldo melalui kontrak publik yang dipasang saat aplikasi dirangkai.

```mermaid
flowchart LR
    HTTP --> Route[Transfer route]
    Route --> UseCase[Quote transfer use case]
    UseCase --> Policy[Transfer policy]
    UseCase --> Contract[Accounts public API]
    Contract --> Storage[Internal account repository]
```

- [Before · controller](../01-application-structure/code-contoh-express/before/controllers/transfer.mjs) dan [service](../01-application-structure/code-contoh-express/before/services/transfer.mjs)
- [After · policy dan use case](../01-application-structure/code-contoh-express/after/features/transfers/) dan [kontrak publik Accounts](../01-application-structure/code-contoh-express/after/features/accounts/index.mjs)

## 4. Review

```powershell
npm run demo -- express before
npm run demo -- express after
npm test
```

| Skenario | Before | After |
| --- | --- | --- |
| Nominal Rp50.000, saldo Rp250.000 | 200, total Rp52.500 | 200, total Rp52.500 |
| Nominal dikirim sebagai string | 400, `INVALID_REQUEST` | 400, `INVALID_REQUEST` |
| Nominal nol | 422, `INVALID_AMOUNT` | 422, `INVALID_AMOUNT` |
| Saldo kurang setelah biaya | 422, `INSUFFICIENT_FUNDS` | 422, `INSUFFICIENT_FUNDS` |

Untuk peer review, periksa apakah Transfers mengenal nama tabel Accounts, apakah keputusan bisnis bisa diuji tanpa HTTP, dan apakah tes menangkap perubahan pada status atau hasil. [Tes kontrak dan fake port](../../test/labs.test.mjs) mengulang skenario ini.
