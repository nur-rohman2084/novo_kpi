# UI Design System & Blueprint: Aplikasi Web KPI NovoClub Batch 4

**Acuan Aset Resmi:** Folder `NOVO CLUB` (Logo `LOGO NOVO CLUB 2026.png`, Font `Carbona`, Key Visual `FA_A4 KV NOVO CLUB 2026.jpg`, & `GUIDE KV FOTO`)  
**Dokumen Terkait:** [Project Brief](file:///C:/Users/Lenovo/.gemini/antigravity/brain/48f24da5-5478-4ffd-9826-ce7cf5bf2422/project_brief_kpi_novoclub.md) | [PRD Sistem KPI](file:///C:/Users/Lenovo/.gemini/antigravity/brain/48f24da5-5478-4ffd-9826-ce7cf5bf2422/prd_kpi_novoclub.md)

---

## 1. Identitas Visual & Filosofi Desain

Berdasarkan *Key Visual* 2026 (*"Berani Berinovasi, Berdampak Tanpa Batas"* / *"Innovative Leader"*), antarmuka aplikasi dirancang dengan karakter:
- **Cerah, Bersih, & Energik:** Dominasi latar putih/mist bersih agar tabel KPI nyaman dibaca berlama-lama, dipadukan dengan gradasi biru langit (*Novo Sky*) pada header/banner.
- **Tegas & Terstruktur:** Menggunakan *Novo Cobalt* (`#215AA8`) sebagai warna utama aksi dan navigasi.
- **Sentuhan Inovasi:** Aksen *Electric Lime* (`#E4FB3B`) berbentuk *pill* gradasi hanya untuk menonjolkan status aktif, label peran, atau pencapaian unggulan (*Predikat A*).
- **Elemen Grafis Khas:** Lengkungan geometris halus (*sweeping rounded arcs*) dan siluet bintang 4-sisi (*4-point sparkle*) sebagai aksen dekoratif ringan di kartu header/login tanpa mengganggu keterbacaan data.

---

## 2. Color Tokens (Terukur dari Aset Resmi 2026)

| Token Name | Hex Code | Sumber Aset | Penggunaan di UI |
| :--- | :--- | :--- | :--- |
| `--novo-cobalt` | `#215AA8` | Logo `NOVO CLUB` & Headline KV | Primary button, active nav, link, judul utama, teks di atas pill lime |
| `--novo-cobalt-hover` | `#194787` | Turunan gelap `#215AA8` | Hover state tombol utama & header tabel |
| `--novo-sky` | `#63B2ED` | Background gradasi KV | Gradasi header/login card, progress bar, border fokus |
| `--novo-sky-soft` | `#78BAEA` | Mid-tone gradasi KV | Aksen chart, secondary highlight |
| `--novo-mist` | `#EDF5F7` | Transisi pill & highlight | Background halaman utama (`app canvas`) & hover row tabel |
| `--novo-cream` | `#E0EBDB` | Highlight kanan atas KV | Gradasi lembut banner & empty state |
| `--novo-lime` | `#E4FB3B` | Pill *"Innovative Leader"* | Badge sorotan (*highlight pill*), tag *"Periode Aktif"*, aksen *sparkle* |
| `--surface-white` | `#FFFFFF` | Standar UI Card | Kartu konten, form input, modal, sidebar |
| `--ink-primary` | `#0F172A` | Teks utama UI | Teks angka KPI, nama staf, paragraf |
| `--ink-muted` | `#64748B` | Teks sekunder | Label kolom, timestamp auto-save, placeholder |

> **Aturan Kontras Wajib:** Warna `--novo-lime` (`#E4FB3B`) **tidak boleh** dipasangkan dengan teks putih. Selalu gunakan teks `--novo-cobalt` (`#215AA8`) atau `--ink-primary` (`#0F172A`) di atasnya (persis seperti badge *"Innovative Leader"* di Key Visual).

### Warna Semantik Status & Predikat KPI
- **Predikat A (`≥ 81%`) / `Verified`:** Background `#DCFCE7`, Teks `#166534` (atau Pill `#E4FB3B` → `#EDF5F7` dengan teks `#215AA8` untuk *Top Performer*)
- **Predikat B (`61%–80.99%`) / `Submitted`:** Background `#DBEAFE`, Teks `#1E40AF`
- **Predikat C (`41%–60.99%`) / `Draft`:** Background `#FEF3C7`, Teks `#92400E`
- **Predikat D (`< 41%`) / `Revision Needed`:** Background `#FEE2E2`, Teks `#991B1B`

---

## 3. Tipografi (*Typography Scale*)

Mengacu pada folder `FONT/` dan gaya tipografi di Key Visual:
- **Display & Heading Font:** `Carbona` (`Regular 400`, `SemiBold 600`, `Bold Slanted 700 Italic`)
  - *Gaya Khas KV:* Kata kunci penting dalam judul utama diberi gaya **Bold Slanted** (miring tebal), misalnya: `Dashboard` ***`Event Project`*** `Region 5`.
- **UI Body & Data/Tabel Font:** `Plus Jakarta Sans` (atau `Inter` sebagai fallback sistem) dengan fitur `font-variant-numeric: tabular-nums` agar seluruh angka bobot (`%`), capaian, dan skor sejajar rapi secara vertikal.

| Level | Font | Size / Line-Height | Weight | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (Page Title)** | `Carbona` | `28px / 36px` | `SemiBold` (+ `Bold Slanted` untuk aksen) | Judul halaman utama & header login |
| **H2 (Section)** | `Carbona` | `20px / 28px` | `SemiBold` | Judul kartu ringkasan & bagian KPI |
| **H3 (Card / Group)** | `Plus Jakarta Sans` | `16px / 24px` | `600` | Nama kompetensi (`Planning`, `Execution`, dll.) |
| **Body** | `Plus Jakarta Sans` | `14px / 20px` | `400` / `500` | Daftar butir indikator & teks feedback |
| **Caption / Badge** | `Plus Jakarta Sans` | `12px / 16px` | `600` | Status badge, `NOVO-ID`, label filter |

---

## 4. Aturan Logo & Aset Brand

- **Logo Utama:** `LOGO NOVO CLUB 2026.png` (*NOVO CLUB by PARAGONCORP*) ditempatkan di pojok kiri atas Sidebar/Navbar dan di header halaman Sign Up/Login.
- **Clear Space:** Beri jarak minimal `16px` di sekeliling logo agar tidak berhimpitan dengan elemen navigasi.
- **Latar Belakang Logo:** Gunakan logo biru (`#215AA8`) di atas latar putih (`#FFFFFF`) atau biru langit sangat terang (`#EDF5F7`).

---

## 5. Design Tokens Siap Pakai (CSS / Tailwind)

```css
:root {
  --novo-cobalt: #215AA8;
  --novo-cobalt-dark: #194787;
  --novo-sky: #63B2ED;
  --novo-sky-soft: #78BAEA;
  --novo-mist: #EDF5F7;
  --novo-cream: #E0EBDB;
  --novo-lime: #E4FB3B;
  --novo-ink: #0F172A;
  --novo-muted: #64748B;
  --novo-border: #E2E8F0;

  --grad-novo-hero: linear-gradient(135deg, #63B2ED 0%, #78BAEA 55%, #E0EBDB 100%);
  --grad-novo-pill: linear-gradient(90deg, #E4FB3B 0%, #EDF5F7 100%);
  --radius-card: 16px;
  --radius-input: 10px;
  --radius-pill: 9999px;
}
```

---

## 6. Blueprint Layout & Komponen per Halaman

### A. Kerangka Utama Aplikasi (*App Shell*)
- **Sidebar Kiri (Desktop `240px`, Mobile Bottom/Drawer):**
  - Logo `NOVO CLUB by PARAGONCORP` di atas.
  - Menu dinamis sesuai role (contoh untuk Head of Division Region):
    1. `Dashboard Divisi`
    2. `Penilaian KPI Bulanan`
    3. `Performance Appraisal`
    4. `Daftar Staf & Indikator`
    5. `Rapor Pribadi Saya`
- **Top Navbar (`64px`, putih `#FFFFFF` + border bawah tipis):**
  - Kiri: Judul halaman aktif + *Pill Periode Aktif* (misal `Periode: Desember 2026` dengan aksen `--grad-novo-pill`).
  - Kanan: Badge Role & Region pengguna (misal `Head of Division • Event Project R5`) + Avatar & Logout.

### B. Halaman Sign Up (Sekali) & Login (Auto-Redirect)
- **Layout Split-Screen:**
  - **Sisi Kiri (45%):** Banner berlatar `--grad-novo-hero` (`#63B2ED` → `#E0EBDB`) dengan motif *sweeping arc* transparan, logo `NOVO CLUB`, dan tagline `Berani Berinovasi, Berdampak Tanpa Batas`.
  - **Sisi Kanan (55%):** Kartu putih bersih berisi:
    - Tab **Masuk (Login):** Email + Password / Google Sign-In → langsung masuk ke workspace sesuai peran yang tersimpan.
    - Tab **Daftar (Sign Up Awal):** Input `Nama Lengkap`, `NOVO-ID`, `Email`, dropdown `Role`, `Asal Region`, dan `Divisi`.

### C. Dashboard Monitoring (HRD Star Team / Head of Star Team / HoR / HRD Region)
- **Top KPI Summary Row (3–4 Kartu):**
  - Kartu berlatar putih dengan aksen garis atas `4px` warna `#215AA8` / `#63B2ED`.
  - Menampilkan: `Kepatuhan Submit`, `Rata-rata Skor`, `Total Staf Dinilai`, `Distribusi Predikat A/B/C/D`.
- **Tabel Monitoring Lintas Divisi / Region:**
  - Header tabel lembut (`#EDF5F7`), angka menggunakan `tabular-nums`.
  - Kolom: `Region`, `Divisi`, `Head of Division`, `Progress Staf (mis. 4/4)`, `Rata-rata Skor`, `Status Pill`, dan tombol `Lihat Detail` / `Verifikasi`.

### D. Workspace Penilaian KPI Bulanan (Head of Division — 1 Layar)
- **Sticky Header Bar:** Menampilkan nama divisi, dropdown periode, indikator `Auto-saved`, tombol `+ Kelola Daftar Staf` (untuk setup awal batch), dan tombol utama `Submit KPI` (`#215AA8`).
- **Staff Selector Strip:** Deretan *pill* nama staf yang sudah tersimpan untuk 1 periode (`✓ Hazel Farel Akmal`, `✓ Zidna`, `Wisnu`, `Nayla`). Klik nama langsung memuat form nilainya.
- **Live Score Banner:** Kartu ringkas bergradasi lembut (`#EDF5F7` → `#FFFFFF`) yang menampilkan `Skor Core`, `Skor Division`, `Skor Final`, dan **Badge Predikat (`A/B/C/D`)** yang berubah *real-time* saat angka diketik.
- **Tabel Input Indikator:** Dikelompokkan per kompetensi (`Planning`, `Execution`, `Result`, `Team Coordination`, `Absence`), dengan kolom `Butir Indikator`, `Target (100%)`, `Bobot (%)`, input angka `Capaian (%)` (`width: 88px`, fokus border `#215AA8`), dan `Skor Akhir` otomatis.
