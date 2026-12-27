# Sesi 2 · Architecture Implementation & End-to-End Integration

**Inventaris Perlengkapan ALP** adalah proyek latihan dengan satu resource, `items`. Peserta akan menampilkan daftar dan menambah item. Data latihan disimpan di database lokal. Pilih Express atau Spring Boot sebagai backend dan gunakan pilihan itu dari Lab 1 sampai Lab 4. Keduanya melayani kontrak yang sama untuk frontend React.

Sumber materi · [Sesi 2 — Software Architecture Implementation](https://docs.google.com/presentation/d/1fDd9KzYH5LV2fiRJeqfKco1l6NdvG-FOz9oOeBNsqMI/edit)

## Mulai cepat

Dari root repo, gunakan Node.js 22.12+ dan npm. Paket SQLite bawaan Node dijalankan dengan flag yang sudah tercantum di script. [Dokumentasi Node.js 22.12](https://nodejs.org/download/release/v22.12.0/docs/api/sqlite.html#sqlite).

```powershell
npm ci
npm run s2:api -- after
```

Di terminal kedua, jalankan frontend.

```powershell
npm run s2:web
```

Buka [Inventaris ALP di port 5174](http://127.0.0.1:5174/). Tambahkan **Kabel HDMI**, cek baris di daftar, lalu reload. Coba juga menyimpan nama kosong dan nama yang sudah terdaftar. API berjalan di [port 3200](http://127.0.0.1:3200/api/items). Tombol **Before** dan **After** di halaman memilih versi API client React. Untuk mengganti struktur backend menjadi baseline, hentikan API dan jalankan `npm run s2:api -- before`.

Untuk jalur Java, hentikan Express dan jalankan Spring Boot di port 3200. Gunakan JDK 17+ dan Maven 3.9.

```powershell
mvn -f sesi-02/alp-dummy/backend-spring/pom.xml spring-boot:run '-Dspring-boot.run.profiles=after'
```

Ganti profil ke `before` untuk mencoba baseline Spring Boot. Express memakai SQLite, sedangkan Spring Boot memakai H2 file-based. Masing-masing versi menggunakan file database latihan terpisah. File tersebut berada di folder lokal `.lab-data/` dan dikecualikan dari Git. Gunakan `ALP_DB_FILE` atau `ALP_JDBC_URL` untuk memilih database tes yang baru tanpa menghapus data latihan.

## Peta lab

| Slide | Folder | Hasil praktik |
| --- | --- | --- |
| 1–3 | Halaman ini | Satu fitur dengan port, frontend, backend, dan database lokal siap |
| 4–8 | [01 Architecture Review & Refactoring](01-architecture-refactoring/README.md) | Baseline, diagram before/after, dan perbandingan kontrak HTTP |
| 9–14 | [02 RESTful API Design](02-rest-api/README.md) | Endpoint matrix, request siap coba, validasi, dan persistensi |
| 15–19 | [03 Frontend–Backend Integration](03-frontend-backend-integration/README.md) | API client React, state form, daftar, dan panduan DevTools |
| 20–25 | [04 Testing & API Documentation](04-testing-openapi/README.md) | Unit test, pengujian HTTP, E2E browser, OpenAPI, dan checklist hasil |

Kode fitur end-to-end ada di satu [folder ALP dummy](alp-dummy/). Pilih [backend Node.js](alp-dummy/backend-node/) atau [backend Spring Boot](alp-dummy/backend-spring/) dan gunakan [frontend React](alp-dummy/frontend/) yang sama.

## Jalankan pengujian

```powershell
npm run s2:test
npm run s2:build
npx playwright install chromium
npm run s2:e2e
```

`s2:e2e` otomatis memulai frontend dan backend Express dengan data tes terpisah. [Lab 04](04-testing-openapi/README.md) memuat perintah Maven dan cara mengulang E2E terhadap Spring Boot.
