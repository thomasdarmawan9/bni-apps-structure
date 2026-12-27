# Lab 03 · Frontend–Backend Integration

Pada slide 15–19, React memakai kontrak GET/POST yang sama untuk Express dan Spring Boot.

```mermaid
sequenceDiagram
    actor Peserta
    participant UI as React
    participant Client as API client
    participant API as Controller
    participant DB as Service, Repository, DB
    Peserta->>UI: Isi nama dan simpan
    UI->>Client: createItem(name)
    Client->>API: POST /api/items
    API->>DB: Simpan nama unik
    alt Nama diterima
        API-->>Client: 201 + item
        UI->>Client: getItems()
        Client->>API: GET /api/items
        API-->>UI: 200 + daftar terbaru
    else Input invalid atau konflik
        API-->>UI: 400 atau 409 + error JSON
    end
```

- [API client before](../alp-dummy/frontend/src/api/before.mjs) mengulang URL, parsing JSON, dan pemeriksaan status di setiap fungsi.
- [API client after](../alp-dummy/frontend/src/api/after.mjs) memusatkan HTTP dan error di `request`, lalu mengekspos `getItems` dan `createItem`.
- [Inventory.jsx](../alp-dummy/frontend/src/Inventory.jsx) menyimpan daftar, status muat/simpan, dan form. Setelah 201, UI mengosongkan input dan mengambil daftar. Jika POST berhasil tetapi GET gagal, UI menampilkan status bahwa item tersimpan dan menyediakan tombol **Muat ulang daftar**.

[Buka UI](http://127.0.0.1:5174/) saat backend dan Vite berjalan. Versi client dipilih melalui tombol **Before** atau **After**. Backend dipilih dari terminal sesuai [panduan sesi](../README.md).

## Proxy dan latihan Network

Vite meneruskan `/api` dari origin frontend ke `http://127.0.0.1:3200`. Jika backend memakai port lain, setel target sebelum menjalankan Vite.

```powershell
$env:ALP_API_TARGET = 'http://127.0.0.1:3202'
npm run s2:web
```

`VITE_API_BASE_URL` tersedia bila frontend harus memanggil API dari origin berbeda. Dalam setup itu, konfigurasikan CORS di server sesuai origin frontend yang benar. Proxy lokal menjaga URL relatif ketika kedua proses berjalan terpisah.

| Gejala | Yang perlu diperiksa |
| --- | --- |
| Gagal memuat daftar | Terminal backend, port 3200, target proxy, dan respons GET |
| 404 | Method, path `/api/items`, dan proxy di DevTools |
| 400 | Payload POST dan body JSON yang memuat `code` serta `message` |
| 409 | Nama yang sudah tercatat, termasuk variasi kapitalisasi |
| 201 tetapi daftar lama | Request GET sesudah POST dan state pemuatan daftar |
| Item hilang setelah reload | Body GET dan file database dari versi backend yang sedang aktif |

Untuk bukti lab, rekam satu POST valid beserta GET lanjutannya, satu POST yang ditolak, dan satu GET setelah reload. Gunakan nama item baru saat mengulang langkah valid.
