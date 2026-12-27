# Lab 02 · RESTful API Design & Implementation

Slide 9–14 mempraktikkan GET koleksi dan POST resource pada modul yang baru direfactor. Gunakan [requests.http](requests.http), Postman, atau PowerShell. Kasus GET detail, PATCH, dan DELETE tersedia sebagai referensi desain untuk pengembangan berikutnya.

| Method dan path | Request | Respons sukses | Format error pada lab |
| --- | --- | --- | --- |
| `GET /api/items` | Tanpa body | 200 · array `[{id,name}]`. Data baru dimulai dari `[]`. | Backend atau route gagal dapat dilacak dari Network |
| `POST /api/items` | JSON `{"name":"Kabel HDMI"}` | 201 · object `{"id":1,"name":"Kabel HDMI"}` pada database baru | 400 `VALIDATION_ERROR` atau `INVALID_JSON`, 409 `DUPLICATE_ITEM`, 415 `UNSUPPORTED_MEDIA_TYPE` |
| `GET /api/items/{id}` | ID di path | Referensi · 200 detail | Referensi · 404 jika ID tidak ada |
| `PATCH /api/items/{id}` | ID dan field yang diubah | Referensi · 200 object yang diperbarui | Referensi · 400, 404, 409 |
| `DELETE /api/items/{id}` | ID di path | Referensi · 204 tanpa body | Referensi · 404 jika ID tidak ada |

Kirim nama berupa string dengan 1–80 karakter setelah spasi di tepi dibuang. Nama tampil sesuai kapitalisasi input. Nama yang sudah tersedia dengan kapitalisasi lain dianggap duplikat dan menghasilkan 409. Error aplikasi untuk request koleksi mengikuti bentuk `{"code":"VALIDATION_ERROR","message":"Name is required"}`.

## Coba dari terminal

Jalankan salah satu backend pada port 3200, lalu kirim permintaan berikut dari terminal lain.

```powershell
curl.exe -i http://127.0.0.1:3200/api/items
@{ name = 'Kabel HDMI' } | ConvertTo-Json -Compress | curl.exe -i -X POST -H "Content-Type: application/json" --data-binary '@-' http://127.0.0.1:3200/api/items
@{ name = '' } | ConvertTo-Json -Compress | curl.exe -i -X POST -H "Content-Type: application/json" --data-binary '@-' http://127.0.0.1:3200/api/items
curl.exe -i http://127.0.0.1:3200/api/items
```

Pada database baru urutannya 200, 201, 400, lalu 200 dan item terlihat. Ulangi POST pertama untuk melihat 409. Saat perlu menilai persistensi, hentikan dan mulai ulang versi backend yang sama lalu kirim GET. File database yang sama akan digunakan kembali.

Lihat [OpenAPI lengkap](../04-testing-openapi/openapi.yaml) ketika menyesuaikan nama resource, field, dan aturan konflik untuk ALP milikmu.
