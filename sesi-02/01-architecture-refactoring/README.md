# Lab 01 · Architecture Review & Refactoring

Pada slide 4–8, ambil baseline dari satu fitur yang sudah bisa dijalankan. Inventaris dummy punya dua versi untuk masing-masing backend agar peserta bisa mengamati refactoring yang sama.

| Stack | Before | After |
| --- | --- | --- |
| Express | [Handler before](../alp-dummy/backend-node/before.mjs) menentukan bentuk input, membuat kunci nama, menjalankan SQL, dan memilih respons. | [Composition root](../alp-dummy/backend-node/after.mjs) merangkai [controller](../alp-dummy/backend-node/after/item-controller.mjs), [service](../alp-dummy/backend-node/after/item-service.mjs), dan [repository](../alp-dummy/backend-node/after/item-repository.mjs). |
| Spring Boot | [Controller before](../alp-dummy/backend-spring/src/main/java/id/lab/alp/before/BaselineItemController.java) memakai JDBC langsung, menentukan nama unik, dan memetakan status. | [Controller](../alp-dummy/backend-spring/src/main/java/id/lab/alp/items/api/ItemController.java) menerima [service](../alp-dummy/backend-spring/src/main/java/id/lab/alp/items/application/ItemService.java) melalui constructor. Service bergantung pada port [ItemRepository](../alp-dummy/backend-spring/src/main/java/id/lab/alp/items/application/ItemRepository.java). |

## Peta dependensi

**Before**

```mermaid
flowchart LR
    HTTP --> Controller["Controller · input, aturan nama, status"]
    Controller --> SQL["Query daftar dan insert"]
    SQL --> DB[(Database)]
```

**After**

```mermaid
flowchart LR
    HTTP --> Controller["Controller · DTO dan status"]
    Controller --> Service["Service · identitas nama unik"]
    Service --> Port["Kontrak repository"]
    Adapter["Adapter repository · query dan mapping"] -. memenuhi .-> Port
    Adapter --> DB[(Database)]
```

Aturan nama unik tetap dilindungi constraint database saat dua permintaan datang bersamaan. Service Express menerima fake repository melalui factory. Pada Spring Boot, constructor injection memasang adapter JDBC dan memungkinkan service diuji lewat stub.

## 1A–1C · Latihan

1. Untuk proyek ALP milikmu, buat branch seperti `feat/alp-inventory-refactor` dan catat hasil `git rev-parse --short HEAD`. Jalankan tes awal dan rekam status serta body GET/POST.
2. Di dummy, jalankan backend **before** dari [panduan Sesi 2](../README.md) dan uji dengan [request Lab 02](../02-rest-api/requests.http). Gunakan database baru saat membandingkan dua versi.
3. Tandai dua masalah di baseline. Controller perlu berubah saat aturan nama berubah dan saat skema data berubah. Pisahkan keduanya dari transport, kemudian jalankan versi **after**.
4. Ulangi request yang sama. GET kosong tetap 200 dan berupa array. POST valid tetap 201 dengan ID. Nama kosong tetap 400 dan nama duplikat tetap 409.
5. Jalankan `npm run s2:test` untuk bukti Express, atau `mvn -f sesi-02/alp-dummy/backend-spring/pom.xml test` untuk Spring Boot. Simpan baseline, diagram, dan hasil pengujian pada commit ALP milikmu.
