# Struktur Sistem & Workflow Pemantauan HR — NOVO CLUB Batch 4

Dokumen ringkas ini merangkum struktur pemantauan berjenjang, komponen grafik laporan, dan alur kerja (workflow) HR dari level Region hingga Star Team (termasuk persiapan evaluasi 6-bulanan / PPH), selaras dengan pratinjau UI di [novoclub-kpi-ui-preview.html](novoclub-kpi-ui-preview.html).

---

## 1. Struktur Hierarki & Cakupan Pemantauan

```mermaid
flowchart TD
    HST["Head of Star Team<br/>(Pantau Nasional + Keputusan PPH)"] --> HRDST["HRD Star Team<br/>(Admin Pusat, Kunci Periode & Core KPI)"]
    HRDST --> HDST["Head of Division Star Team<br/>(Pantau Divisinya di Semua Region)"]
    HRDST --> HOR["Head of Region / HoR<br/>(Pantau Semua Divisi di Region-nya)"]
    HOR --> HRDR["HRD Region<br/>(Verifikasi Bulanan & Coaching Staf Region)"]
    HRDR --> HDR["Head of Division Region<br/>(Setup Staf Sekali + Isi Nilai 1-Layar)"]
    HDR --> STF["Staff Divisi<br/>(Lihat Rapor & Isi Refleksi 6-Bulanan)"]
```

| Role | Cakupan Pantau | Fokus Utama |
| :--- | :--- | :--- |
| **HRD Star Team & Head of Star Team** | Seluruh Region & Divisi (Nasional) | Kepatuhan submit nasional, tren skor, dan dasar objektif PPH |
| **Head of Division Star Team** | Divisi yang sama di semua Region | Konsistensi kualitas kerja antar-region |
| **HoR & HRD Region** | Semua Divisi & Staf di Region-nya | Verifikasi nilai bulanan, deteksi kendala, dan *coaching* staf |
| **Head of Division Region** | Staf di Divisi & Region-nya | Penilaian KPI bulanan tanpa ketik ulang biodata |

---

## 2. Struktur Grafik & Laporan Dashboard

Agar HR tidak hanya membaca angka mentah, Dashboard Monitoring dibagi menjadi 3 lapisan visual:

1. **Kartu Ringkasan Atas (Executive Pulse):**
   - `Kepatuhan Submit` (jumlah divisi yang sudah *Submitted* vs *Draft*)
   - `Rata-rata Skor` & Predikat umum (`A ≥ 81%`, `B ≥ 61%`, `C ≥ 41%`, `D < 41%`)
   - `Total Staf Dinilai` & `Distribusi Predikat`
2. **Grafik Laporan Umum:**
   - **Grafik Tren Skor Bulanan (`Agu – Des`):** Memantau apakah performa tim stabil, naik, atau turun menjelang 6-bulanan.
   - **Grafik Performa per Divisi + Sebaran Predikat (`A/B/C/D`):** Membandingkan kesehatan antar-divisi sekaligus proporsi staf *top performer* vs yang butuh perhatian.
3. **Tabel Drill-Down (`Per Divisi` → `Semua Staf di Bawah Naungan`):**
   - **Ringkasan Per Divisi:** Status submit (`Draft`, `Submitted`, `Verified Region`) dan aksi cepat (*Verifikasi* / *Remind*).
   - **Monitoring Semua Staf:** Menampilkan `Skor Core`, `Skor Division`, `Skor Final`, `Catatan Kendala`, tombol **Filter `Perlu Perhatian (< 61%)`**, dan tautan langsung ke **Rapor Individu**.

---

## 3. Workflow Pemantauan HR (Siklus Bulanan → PPH)

```mermaid
flowchart LR
    W1["Tgl 28–30<br/>Pantau Kepatuhan<br/>(Cek Draft vs Submitted)"] --> W2["Tgl 31–2<br/>Verifikasi Berjenjang<br/>(HRD Region & HoR)"]
    W2 --> W3["Tgl 3–7<br/>Early Warning & Coaching<br/>(Filter Skor < 61%)"]
    W3 --> W4["Bulan ke-6<br/>Rekap PPH & Appraisal<br/>(Tren 6 Bulan + Refleksi)"]
```

1. **Tgl 28–30 — Pantau Kepatuhan:** HR melihat kartu *Kepatuhan Submit* dan grafik divisi, lalu mengirim pengingat ke Head of Division yang masih berstatus `Draft`.
2. **Tgl 31–2 — Verifikasi Berjenjang:** HRD Region & HoR membuka tab *Monitoring Semua Staf*, meninjau kewajaran skor serta *Catatan Kendala*, lalu menandai `Verified Region` sebelum dikunci HRD Star Team.
3. **Tgl 3–7 — Early Warning & Coaching:** HR mengaktifkan filter `< 61%` (Predikat C/D) untuk menjadwalkan pendampingan bersama Head of Division terkait di bulan berjalan.
4. **Bulan ke-6 — Evaluasi Akhir & PPH:** Head of Star Team dan HRD menggunakan rekam jejak grafik 6 bulan + hasil refleksi *Performance Appraisal* sebagai dasar objektif penilaian akhir dan penghargaan (PPH).
