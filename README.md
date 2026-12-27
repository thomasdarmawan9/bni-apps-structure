# BNI ODP IT Developer · Architecture Labs

Mulai dari [Panduan Peserta](PANDUAN-PESERTA.md) untuk clone repo, mencoba Before/After di kedua sesi, dan menerapkan latihan ke project ALP kamu.

| Sesi | Proyek latihan | Mulai |
| --- | --- | --- |
| Sesi 1 · Software Architecture & Application Design | Contoh arsitektur dan design patterns dengan transfer simulasi | [Panduan Sesi 1](#sesi-1--mulai-dari-sini) |
| Sesi 2 · Architecture Implementation & End-to-End Integration | Inventaris ALP dummy dengan React dan pilihan backend Express atau Spring Boot | [Panduan Sesi 2](sesi-02/README.md) |

Sumber materi · [Sesi 1 — Frontend & Backend Architecture](https://docs.google.com/presentation/d/1AaoiPg8VS9tEQ_2p7vhKGEZz8x4MFiBA-NinzS6bXbo/edit)

## Sesi 1 · Mulai dari sini

Jalankan dari folder ini dengan Node.js 22.12 atau lebih baru dan npm.

```powershell
npm ci
npm run demo -- --list
npm run demo -- express
npm run demo -- srp after
npm run demo -- --all
npm test
```

Ganti `express` dengan nama lab dari tabel bab. Tanpa argumen versi, perintah mencetak hasil **before** dan **after**. Lab React dan Spring Boot memakai perintah tersendiri.

```powershell
npm run react
npm run build:react
mvn -f sesi-01/01-application-structure/code-contoh-spring-boot/pom.xml test
```

Buka [React di port 5173](http://localhost:5173/) saat Vite berjalan dan pilih tombol **Before** atau **After**. Untuk Spring Boot, gunakan JDK 17 atau lebih baru dan Maven 3.9, lalu ikuti langkah menjalankan kedua profil di panduan bab 1. Contoh perintah HTTP memakai PowerShell.

## Peta proyek Sesi 1

| Folder | Slide | Lab |
| --- | --- | --- |
| [01 Application Structure](sesi-01/01-application-structure/README.md) | 3–11 | Express, React, Spring Boot, batas transaksi |
| [02 SOLID Principles](sesi-01/02-solid/README.md) | 12–19 | SRP, OCP, LSP, ISP, DIP dan dependency injection |
| [03 Architectural Patterns](sesi-01/03-architecture-patterns/README.md) | 20–28 | Layered, MVC, MVVM, Clean, Hexagonal, tactical DDD, bounded context |
| [04 Application Architecture Styles](sesi-01/04-architecture-styles/README.md) | 29–36 | Monolith, modular monolith, microservices, event-driven dan trade-off |
| [05 Software Design Patterns](sesi-01/05-design-patterns/README.md) | 37–45 | Factory, Builder, Singleton, Adapter, Facade, Strategy, Observer, Repository |
| [06 Refactoring ALP](sesi-01/06-refactoring-alp/README.md) | 46 | Peta before/after, keputusan desain, dan hasil uji yang bisa diulang |

Slide 1–2 memberi konteks dan tujuan pembelajaran. Slide 47–48 menutup sesi dengan diskusi dan ucapan terima kasih.
