# Lab 04 · Testing & API Documentation

Slide 20–25 membagi bukti menjadi tes unit, integrasi, dan end-to-end. Gunakan satu skenario yang sama dari endpoint sampai browser.

| Level | Express | Spring Boot |
| --- | --- | --- |
| Unit | [item-service.test.mjs](node/item-service.test.mjs) mengganti repository tanpa DB | [ItemServiceTest.java](../alp-dummy/backend-spring/src/test/java/id/lab/alp/ItemServiceTest.java) memakai stub |
| Integrasi | [api.test.mjs](node/api.test.mjs) mengirim HTTP sungguhan ke kedua versi dan membuka ulang file SQLite | [ItemContractTest.java](../alp-dummy/backend-spring/src/test/java/id/lab/alp/ItemContractTest.java) memeriksa profil before dan after lewat MockMvc dengan H2 terisolasi |
| E2E browser | [inventory.e2e.mjs](e2e/inventory.e2e.mjs) menguji daftar, submit, validasi, duplikat, reload, dan pemulihan saat GET lanjutan gagal | Suite yang sama dapat diarahkan ke proses Spring Boot |

## Perintah pengujian

```powershell
npm run s2:test
mvn -f sesi-02/alp-dummy/backend-spring/pom.xml test
npx playwright install chromium
npm run s2:e2e
```

E2E default memakai SQLite di memori pada proses Express khusus tes dan Vite pada port 5184. Untuk memakai Spring Boot, mulai profil after atau before di terminal lain dengan H2 terisolasi.

```powershell
$env:ALP_JDBC_URL = 'jdbc:h2:mem:alp_e2e;DB_CLOSE_DELAY=-1'
mvn -f sesi-02/alp-dummy/backend-spring/pom.xml spring-boot:run '-Dspring-boot.run.profiles=after'
```

Jalankan E2E dengan menunjuk ke proses tersebut.

```powershell
$env:ALP_E2E_BACKEND_URL = 'http://127.0.0.1:3200'
npm run s2:e2e
```

## Kontrak yang dapat direview

[openapi.yaml](openapi.yaml) mendeskripsikan request, response, status, dan contoh payload untuk GET/POST. [Tes OpenAPI](node/openapi.test.mjs) memvalidasi file dan memeriksa schema respons. Cocokkan juga dengan [endpoint matrix dan request](../02-rest-api/README.md). Saat mengadaptasi lab, sesuaikan kontrak jika aturan fitur atau bentuk error berubah.

## Contoh bukti hasil dummy

| Pemeriksaan | Ekspektasi | Hasil aktual |
| --- | --- | --- |
| GET database kosong | 200 dan array kosong | Lulus · `[]` pada before dan after kedua backend |
| POST `"  Kabel HDMI  "` | 201 dengan ID dan nama tanpa spasi tepi | Lulus · objek berisi `id` dan `name: "Kabel HDMI"` |
| POST nama kosong | 400 dan `VALIDATION_ERROR` | Lulus · `message: "Name is required"`, daftar tetap |
| POST nama duplikat | 409 dan `DUPLICATE_ITEM` | Lulus · hanya satu item dengan nama yang sama |
| Submit dari React, lalu reload | Item tetap terlihat | Lulus · client before dan after, terhadap Express dan Spring Boot |
| POST sukses, GET lanjutan gagal | UI menampilkan status simpan dan bisa mencoba GET lagi | Lulus · item muncul setelah tombol **Muat ulang daftar** dipakai |
| Buka ulang SQLite atau mulai ulang Spring Boot dengan file H2 yang sama | GET masih menampilkan item | Lulus · data tetap tersimpan di kedua database lokal |

## Checklist saat berpindah ke ALP sendiri

- Catat branch dan commit awal, dua code smell, diagram before/after, serta hasil baseline.
- Lengkapi endpoint matrix dengan status dan respons JSON aktual untuk validasi, sukses, dan konflik.
- Dari browser, kumpulkan jejak POST valid, POST invalid, GET setelah POST, dan GET setelah reload.
- Simpan hasil unit, integrasi, dan E2E. Gunakan data uji terpisah dan review kontrak dengan rekan.
