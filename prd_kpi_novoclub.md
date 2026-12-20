# Product Requirements Document (PRD): NovoClub KPI & Performance Appraisal System

**Versi:** 1.0  
**Tanggal:** 20 Desember 2026  
**Pemilik Inisiatif:** Head of Division Event Project — Novo Region 5  
**Target Pengguna:** NovoClub Batch 4 (Star Team & Seluruh Region)

---

## 1. Ringkasan Produk

**NovoClub KPI & Performance Appraisal System** adalah aplikasi web terpusat berbasis *Role-Based Access Control (RBAC)* untuk menggantikan alur penilaian ganda (Google Sheets + Google Form) menjadi satu sistem terintegrasi. Aplikasi ini menghubungkan proses penilaian dari level **Staff** hingga **Head of Star Team** dengan satu aliran data yang konsisten, otomatis, dan dapat dipantau secara *real-time*.

---

## 2. Pengguna, Peran & Matriks Hak Akses (RBAC)

Sistem mendukung **multi-role** (jika satu pengurus memiliki dua peran, misalnya sebagai *Staff Star Team* sekaligus *Head of Division Region*, ia dapat berpindah peran melalui *Role Switcher* tanpa logout).

| Role | Level | Cakupan Data | Hak Akses (CRUD & Approval) |
| :--- | :--- | :--- | :--- |
| **HRD Star Team** | Pusat (Admin) | Semua Region & Semua Divisi | Kelola Master User, Region, Divisi, Periode; Kunci `Core Indicator`; Lihat semua skor; *Override/Reopen* status submit; Ekspor data nasional. |
| **Head of Star Team** | Pusat (Eksekutif) | Semua Region & Semua Divisi | *Read-only* Dashboard Nasional, tren skor antar-region/divisi, dan laporan *Performance Appraisal*. |
| **Head of Division Star Team** | Pusat (Divisi) | Divisi terkait di Semua Region | *Read-only* performa divisi yang sama di seluruh region (contoh: Event Project Region 1–N) + memberi catatan/rekomendasi strategis. |
| **Head of Region (HoR / Vice)** | Region | Semua Divisi di Region-nya | Pantau status submit & skor seluruh divisi di region-nya; Lihat detail rapor staf; Beri catatan evaluasi ke Head of Division. |
| **HRD Region** | Region | Semua Divisi di Region-nya | Verifikasi/review kepatuhan submit divisi di region-nya (tgl 28–31); Bantu manajemen anggota region; Pantau tindak lanjut *Appraisal*. |
| **Head of Division Region** | Divisi Region | Staf di Divisi & Region-nya | Edit `Division Indicator` (total bobot 100%); Isi nilai `Capaian (%)` bulanan & `Performance Appraisal` stafnya; Submit laporan bulanan. |
| **Staff** | Individu | Data Pribadi | Lihat rapor KPI & predikat pribadi per bulan; Isi *Self-Evaluation*, *Peer/Upward Feedback*, dan esai refleksi 6-bulanan. |

---

## 3. Arsitektur Sistem & Aliran Data (*Data Flow & Workflow*)

### 3.1 Aliran Data End-to-End

```mermaid
flowchart LR
    subgraph Master["1. Master Setup (HRD Star Team)"]
        M1[Master Directory Pengurus]
        M2[Core Indicator - 17 Butir]
        M3[Jadwal Periode Bulanan & 6-Bulanan]
    end

    subgraph DivSetup["2. Setup Divisi (Head of Division)"]
        D1[Custom Division Indicator - 15 Butir]
    end

    subgraph Input["3. Input Penilaian (1 Tempat)"]
        I1[Penilaian Bulanan KPI<br/>Head of Division -> Staff]
        I2[Appraisal & Feedback 6-Bulanan<br/>Head of Div + Staff]
    end

    subgraph Engine["4. Engine Kalkulasi & Status"]
        E1[Hitung Skor Core + Division]
        E2[Generate Predikat A/B/C/D]
        E3[Update Status Workflow]
    end

    subgraph Monitor["5. Output & Monitoring"]
        O1[Dashboard HRD Region & HoR]
        O2[Dashboard Head of Div Pusat]
        O3[Dashboard HRD & Head of Star Team]
        O4[Rapor PDF / Excel Individu]
    end

    Master --> DivSetup
    Master --> Input
    DivSetup --> Input
    Input --> Engine
    Engine --> Monitor
```

### 3.2 Siklus Status Penilaian Bulanan (*State Machine*)

Setiap laporan KPI bulanan per Divisi-Region memiliki status yang terpantau oleh atasan:

```mermaid
stateDiagram-v2
    [*] --> Open: Periode dibuka HRD Star Team (Tgl 28)
    Open --> Draft: Head of Division mulai mengisi nilai (Auto-save)
    Draft --> Submitted: Head of Division klik "Submit KPI" (Validasi 100%)
    Submitted --> Verified_Region: HRD Region / HoR menandai "Reviewed"
    Submitted --> Revision_Needed: HRD Region meminta revisi (dengan catatan)
    Revision_Needed --> Submitted: Head of Division perbaiki & submit ulang
    Verified_Region --> Locked: Periode ditutup HRD Star Team (Setelah Tgl 31)
```

---

## 4. Model Data & Logika Perhitungan

### 4.1 Entitas Database Utama

1. **`users`**: `id`, `novo_id` (unik, misal `NOVO4-31890`), `name`, `email`, `is_active`
2. **`user_roles`**: `id`, `user_id`, `role_type` (`HRD_STAR`, `HEAD_STAR`, `HEAD_DIV_STAR`, `HOR`, `HRD_REGION`, `HEAD_DIV_REGION`, `STAFF`), `region_id` (nullable untuk pusat), `division_id` (nullable untuk HoR/HRD)
3. **`regions`**: `id`, `code` (`R5`), `name` (`Region 5 (Jawa Barat & Jawa Tengah)`)
4. **`divisions`**: `id`, `name` (`Event Project`, `HRD`, `Media Sosial`, `Partnership`, `Project Management`, dll.)
5. **`evaluation_periods`**: `id`, `name` (`Desember 2026`), `type` (`MONTHLY_KPI` / `PERFORMANCE_APPRAISAL`), `start_date`, `due_date`, `status` (`OPEN` / `LOCKED`)
6. **`kpi_indicators`**: `id`, `category` (`CORE` / `DIVISION`), `division_id`, `region_id`, `competency` (misal `Planning`, `Execution`), `description`, `target_pct` (`100`), `weight_pct`, `is_locked`
7. **`kpi_submissions`**: `id`, `period_id`, `division_id`, `region_id`, `evaluator_id`, `status` (`DRAFT`, `SUBMITTED`, `REVISION_NEEDED`, `VERIFIED_REGION`, `LOCKED`), `submitted_at`, `reviewed_by`
8. **`kpi_scores`**: `id`, `submission_id`, `staff_id`, `indicator_id`, `achievement_pct` (`0–100`), `weighted_score`, `notes`
9. **`appraisal_responses`**: `id`, `period_id`, `staff_id`, `evaluator_id`, `section` (`A_INDIVIDUAL`, `B_IND_FEEDBACK`, `C_DIVISION`, `D_DIV_FEEDBACK`), `item_key`, `score_pct`, `text_answer`

### 4.2 Rumus Perhitungan Skor & Predikat

Menjaga konsistensi penuh dengan rumus di `TEMPLATE KPI STAFF`:
- **Skor per Butir Indikator:**
  $$\text{Skor Akhir Butir} = \text{Bobot KPI (\%)} \times \frac{\text{Capaian (\%)}}{100}$$
- **Total Skor Core Indicator (Bobot Total = 100%):**
  $$\text{Total Core} = \sum_{i=1}^{17} \text{Skor Akhir Butir Core}_i$$
- **Total Skor Division Indicator (Bobot Total = 100%):**
  $$\text{Total Division} = \sum_{j=1}^{15} \text{Skor Akhir Butir Division}_j$$
- **Skor Gabungan Bulanan (50% Core + 50% Division, atau bobot konfigurabel HRD Star Team):**
  $$\text{Skor Final} = \frac{\text{Total Core} + \text{Total Division}}{2}$$
- **Konversi Predikat Otomatis:**
  - `A` (Sangat Baik): $\ge 81\%$
  - `B` (Baik): $61\% - 80.99\%$
  - `C` (Cukup): $41\% - 60.99\%$
  - `D` (Kurang): $< 41\%$

---

## 5. Spesifikasi Tampilan (*UI/UX Wireframes*)

### 5.1 Alur Sign Up Awal & Login Otomatis (Remembered Role)
- **Sign Up / Onboarding Pertama Kali (Sekali Saja):** Pengguna mendaftar menggunakan Email/Google & `NOVO-ID`, lalu memilih **Role**, **Asal Region**, dan **Divisi** (atau akun sudah di-*pre-assign* oleh HRD).
- **Login Berikutnya (Tanpa Pilih Ulang):** Sistem **langsung mengingat peran yang terdaftar** dan mengarahkan pengguna langsung ke Dashboard/Workspace-nya. *Role Switcher* hanya muncul sebagai dropdown kecil di pojok Navbar apabila pengguna kebetulan memiliki peran ganda.

```text
+-------------------------------------------------------------------+
|  NOVOCLUB BATCH 4 — SIGN UP / PENDAFTARAN AWAL (SEKALI SAJA)      |
+-------------------------------------------------------------------+
|  Nama Lengkap : [ ________________________ ]                      |
|  NOVO-ID      : [ NOVO4-XXXXX ____________ ]                      |
|  Email        : [ nama@email.com _________ ]                      |
|  Role         : [ Head of Division Region v ]                     |
|  Asal Region  : [ Region 5 (Jabar & Jateng) v ]                   |
|  Divisi       : [ Event Project             v ]                   |
|                                                                   |
|  [Daftar & Simpan Peran]  -> Login berikutnya langsung ke Home!   |
+-------------------------------------------------------------------+
```

### 5.2 Dashboard Monitoring (Tampilan HRD Star Team, Head of Star Team, HoR, HRD Region)
Tampilan beradaptasi otomatis sesuai cakupan role:
- **HRD / Head of Star Team:** melihat semua Region & Divisi.
- **HoR / HRD Region:** otomatis terfilter hanya Region-nya (misal Region 5).

```text
+-----------------------------------------------------------------------------------+
| [Logo] NovoClub KPI   | Role: [HRD Region 5 v] | Periode: [Desember 2026 v]       |
+-----------------------------------------------------------------------------------+
|  RINGKASAN REGION 5                                                               |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|  | Kepatuhan Submit   |  | Rata-rata Skor     |  | Distribusi Predikat         |  |
|  | 3 / 4 Divisi (75%) |  | 84.5% (Predikat A) |  | A: 12 | B: 4 | C: 1 | D: 0  |  |
|  +--------------------+  +--------------------+  +-----------------------------+  |
|                                                                                   |
|  STATUS PER DIVISI                                   [Filter: Semua Status v]     |
|  +------------------+-------------+-----------+-------------+------------------+  |
|  | Divisi           | Head of Div | Jml Staff | Rata-rata   | Status           |  |
|  +------------------+-------------+-----------+-------------+------------------+  |
|  | Event Project    | [User]      | 4 Staff   | 86.2% (A)   | [Submitted]      |  |
|  | HRD              | Meisya/PIC  | 5 Staff   | 83.0% (A)   | [Verified]       |  |
|  | Media Sosial     | PIC Medsos  | 4 Staff   | -           | [Draft - Due 31] |  |
|  | Partnership      | PIC Partner | 3 Staff   | 81.5% (A)   | [Submitted]      |  |
|  +------------------+-------------+-----------+-------------+------------------+  |
+-----------------------------------------------------------------------------------+
```

### 5.3 Setup Staf Awal Periode & Workspace Penilaian Bulanan (Head of Division)
1. **Setup Identitas Staf (Sekali di Awal Periode/Batch):** Head of Division mengisi atau mengimpor daftar identitas staf divisinya (`Nama`, `NOVO-ID`, `Asal Region`, `Jabatan`) satu kali saja. Data ini **tersimpan selama 1 periode penuh** (bisa ditambah/edit jika ada pergantian staf, tapi tidak perlu diisi ulang tiap bulan).
2. **Penilaian Bulanan (1 Layar):** Setiap bulan (tgl 28–31), Head of Division cukup **klik nama staf** yang sudah tersimpan di daftar, lalu langsung mengisi nilai `Capaian (%)` sesuai indikator KPI-nya.

```text
+-----------------------------------------------------------------------------------+
| PENILAIAN KPI BULANAN — EVENT PROJECT (REGION 5)     Periode: [Desember 2026 v]   |
| Status: [DRAFT - Auto-saved 19:10 WIB]      [+ Kelola Daftar Staf] [Submit KPI]   |
+-----------------------------------------------------------------------------------+
| Pilih Staff (Tersimpan 1 Periode):                                                |
| [✓ Hazel Farel Akmal]  [✓ Zidna]  [✓ Wisnu]  [✓ Nayla]    (Progress: 4/4 terisi)  |
+-----------------------------------------------------------------------------------+
| Biodata (Tersimpan): Hazel Farel Akmal | NOVO4-31890 | Region 5 (Jawa Tengah)     |
| Ringkasan Live: Core: 88% | Division: 85% | Total: 86.5% -> Predikat [ A ]        |
+-----------------------------------------------------------------------------------+
| TAB: [A. Core Indicator (17 Butir)]  [B. Division Indicator (15 Butir)]           |
|                                                                                   |
| Kompetensi: Planning (20%)                                                        |
| 1. Merancang konsep acara & alur rundown detail | Bobot: 7% | Capaian: [ 90 ] %   |
| 2. Menyusun teks MC & kebutuhan teknis hari-H   | Bobot: 7% | Capaian: [ 85 ] %   |
| 3. Menyusun timeline & pembagian peran          | Bobot: 6% | Capaian: [ 80 ] %   |
| ...                                                                               |
| [Lanjut ke Staff Berikutnya ->]                                                   |
+-----------------------------------------------------------------------------------+
```

### 5.4 Halaman Rapor Individu & Performance Appraisal (Tampilan Staff & 1-on-1)
- Menampilkan kartu skor bulanan, grafik tren dari Bulan 1 s.d. Bulan 6, rincian nilai per kompetensi, serta tombol **Download Rapor (PDF)**.
- Saat periode 6-bulanan aktif, muncul tab **Performance Appraisal** untuk mengisi refleksi/feedback (Bagian B & D) secara langsung.

---

## 6. Persyaratan Fungsional Utama (*Functional Requirements*)

1. **FR-01 (Zero Double Entry):** Penilaian KPI bulanan yang disubmit oleh Head of Division otomatis masuk ke *Master Database* dan langsung terlihat oleh HRD Region, HoR, Head of Division Pusat, dan HRD Star Team.
2. **FR-02 (Validasi Bobot 100%):** Pada menu *Setup Division Indicator*, sistem wajib memvalidasi bahwa jumlah bobot seluruh butir indikator divisi tepat `100%` sebelum dapat disimpan.
3. **FR-03 (Validasi Rentang Nilai):** Input `Capaian (%)` hanya menerima angka `0` hingga `100`.
4. **FR-04 (Audit Trail & Revision):** Setiap perubahan status (`Draft` → `Submitted` → `Revision Needed` → `Verified`) mencatat waktu (*timestamp*) dan nama pengguna (*actor*).
5. **FR-05 (Reminder Otomatis):** Notifikasi email/WhatsApp reminder (opsional via webhook) untuk divisi yang masih berstatus `Open` atau `Draft` pada H-2 deadline (tanggal 29).

---

## 7. Persyaratan Non-Fungsional (*Non-Functional Requirements*)

- **Keamanan Data (Row-Level Security):** Pengguna di Region 5 tidak boleh bisa mengakses atau mengubah nilai staf di Region lain melalui manipulasi URL/API.
- **Performa:** Halaman *Bulk Grading* dan Dashboard harus memuat dalam `< 2 detik` untuk dataset hingga 1.000 pengurus aktif.
- **Kompatibilitas:** Responsif di browser desktop (Chrome/Edge) dan mobile (Safari/Chrome Mobile).

---

## 8. Rekomendasi Implementasi Teknis

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS + Shadcn UI (komponen tabel, badge status, dan modal bersih).
- **Backend & Database:** Supabase (PostgreSQL + Google OAuth + *Row Level Security* untuk menegakkan RBAC di level database).
- **Deployment:** Vercel (mendukung preview URL untuk uji coba bersama HRD Star Team sebelum rilis penuh).
