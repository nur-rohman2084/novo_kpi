# Project Brief: Aplikasi Web Terintegrasi KPI & Performance Appraisal NovoClub Batch 4

**Disusun untuk:** Head of Division Event Project — Novo Region 5 (Jawa Barat & Jawa Tengah)  
**Target Pembaca:** Novo Star Team (HRD), Head of Star Team, Head of Region (HoR), dan Head of Division seluruh Region  
**Tanggal:** 20 Desember 2026  
**Dokumen Terkait:** [PRD Sistem KPI & Performance Appraisal](file:///C:/Users/Lenovo/.gemini/antigravity/brain/48f24da5-5478-4ffd-9826-ce7cf5bf2422/prd_kpi_novoclub.md)

---

## 1. Latar Belakang & Masalah Saat Ini

Saat ini, alur penilaian kinerja di NovoClub Batch 4 berjalan melalui **dua jalur terpisah**:
1. **Google Sheets per Region & Divisi** (contoh: *KPI NOVOCLUB BATCH 4_ Region 5_ Event Project*), dengan pola 2 tab per staf (`KPI-<Nama>` dan `PERFORMANCE APPRAISAL-<Nama>`) sehingga untuk 4 staf saja sudah ada 10 tab.
2. **Google Form Bulanan & 6-Bulanan** (*MONTHLY KEY PERFORMANCE INDICATOR FORM NOVOCLUB BATCH 4*), yang mewajibkan penilai mengetik ulang 8 data identitas di Page 1 setiap kali menilai 1 staf setiap bulan.

### Akar Masalah yang Ditemukan
- **Kerja Ganda (*Double Entry*):** Head of Division harus menyamakan isi GForm dengan Spreadsheet secara manual setiap tanggal 28–31.
- **Ketidaksinkronan Struktur Data:** Di GForm Page 1 tidak ada field `Asal Region`, dan pilihan `Divisi` belum mencantumkan `Event Project` (hanya `HRD`, `Media Sosial`, `Partnership`, `Project Management`).
- **Tidak Ada Histori Bulanan:** Tab KPI di sheet hanya memiliki 1 kolom `Capaian (%)`, sehingga penilaian bulanan rawan menimpa data bulan sebelumnya.
- **Fragmentasi & Monitoring Manual:** Star Team dan HoR harus mengecek file region satu per satu dan mencocokkannya dengan hasil GForm secara manual.

---

## 2. Visi Solusi & Struktur Hierarki

Menggantikan kombinasi GSheet manual + GForm duplikat menjadi **1 Aplikasi Web Terpadu** (*Single Source of Truth*) dengan sistem **Login & Role-Based Access Control (RBAC)** yang mengikuti alur tata kelola NovoClub:

```mermaid
flowchart TD
    HST["Head of Star Team"] --> HRDST["HRD Star Team (Admin & Koordinator KPI Pusat)"]
    HRDST --> HDST["Head of Division Star Team (Pusat)"]
    HDST --> STFST["Staff Star Team"]
    HRDST --> HOR["Head of Region (HoR / Vice)"]
    HOR --> HRDR["HRD Region"]
    HRDR --> HDR["Head of Division Region<br/>(Contoh: Event Project Region 5)"]
    HDR --> STF["Staff Divisi Region<br/>(Contoh: Hazel, Zidna, Wisnu, Nayla)"]
```

---

## 3. Ruang Lingkup Proyek (*Scope*)

### Termasuk dalam Ruang Lingkup (*In-Scope*)
- Autentikasi pengguna (Google Sign-In / NOVO-ID) dengan *Role Switcher* bagi pengurus yang memiliki peran ganda.
- Manajemen Master Data (Region, Divisi, Pengurus, dan Periode Penilaian).
- Editor `Core Indicator` (terkunci oleh HRD Star Team) dan `Division Indicator` (dapat disesuaikan oleh Head of Division).
- Workspace Penilaian Bulanan 1-layar (*Bulk Grading*) dengan kalkulasi skor & predikat otomatis (`A/B/C/D`).
- Modul *Performance Appraisal* 6-bulanan (penilaian kuantitatif + feedback kualitatif).
- Dashboard Monitoring bertingkat (Nasional, Lintas Region per Divisi, dan Regional).
- Ekspor rapor individu & rekap ke PDF / Excel (CSV/XLSX).

### Di Luar Ruang Lingkup (*Out-of-Scope* Fase 1)
- Integrasi otomatis ke sistem absensi/presensi rapat eksternal atau Google Calendar.
- Aplikasi mobile native (Android/iOS) — cukup menggunakan *Responsive Web App* yang nyaman dibuka di HP maupun laptop.
- Sistem penggajian/insentif finansial (karena NovoClub berbasis organisasi/komunitas).

---

## 4. Dampak & Metrik Keberhasilan (*Success Metrics*)

| Metrik | Kondisi Saat Ini | Target Setelah Sistem Berjalan |
| :--- | :--- | :--- |
| **Waktu Input Head of Division** | ~30–60 menit/bulan (isi Sheet + ketik ulang GForm per staf) | **< 10 menit/bulan** (1 layar untuk semua staf, 0 ketik ulang biodata) |
| **Tingkat Kerja Ganda** | 2 sistem terpisah (GSheet & GForm) | **0%** (Single Source of Truth) |
| **Kepatuhan Submit Tepat Waktu** | Sulit dilacak lintas region | **≥ 95% divisi submit sebelum tgl 31** (terpantau *real-time* di dashboard) |
| **Waktu Rekap HRD Star Team** | Rekap manual antar puluhan file & GForm | **Instan (< 1 menit)** via dashboard & tombol ekspor |

---

## 5. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| **Resistensi adaptasi sistem baru** di beberapa region | Pengurus tetap memakai sheet lama | Desain UI dibuat sangat mirip struktur tabel KPI yang sudah dikenal, plus impor data awal dari template Excel/CSV. |
| **Perubahan bobot indikator divisi merusak total 100%** | Skor akhir tidak valid | Sistem memblokir tombol *Save* jika total bobot `Division Indicator` bukan `100%`. |
| **Koneksi atau akses HP saat deadline tgl 30/31** | Gagal submit di menit akhir | Fitur *Auto-save Draft* setiap input angka, sehingga progres tidak hilang meski halaman tertutup. |

---

## 6. Rencana Implementasi Bertahap

1. **Fase 1 — Finalisasi PRD & Prototipe UI:** Validasi alur data, struktur hierarki, dan tampilan bersama perwakilan HRD Star Team & Region 5.
2. **Fase 2 — Pilot Project Region 5 (Event Project):** Uji coba penilaian 1 siklus bulanan menggunakan aplikasi untuk tim Event Project Region 5.
3. **Fase 3 — Rollout Nasional:** Impor seluruh *Master Directory* pengurus Batch 4 dan aktifkan monitoring penuh untuk seluruh Region & Star Team.
