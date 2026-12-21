import {
  AppUser,
  AppraisalResponse,
  Division,
  EvaluationPeriod,
  KpiIndicator,
  KpiScore,
  KpiSubmission,
  Region,
} from "@/types/kpi";

export const SEED_REGIONS: Region[] = [
  { id: "r1", code: "R1", name: "Region 1 (Jakarta)" },
  { id: "r2", code: "R2", name: "Region 2 (Bodetabek & Banten)" },
  { id: "r3", code: "R3", name: "Region 3 (Jawa Barat)" },
  { id: "r4", code: "R4", name: "Region 4 (Yogyakarta & Magelang)" },
  { id: "r5", code: "R5", name: "Region 5 (Jawa Tengah)" },
  { id: "r6", code: "R6", name: "Region 6 (Jawa Timur)" },
  { id: "r7", code: "R7", name: "Region 7 (Sumatera Atas)" },
  { id: "r8", code: "R8", name: "Region 8 (Sumatera Barat)" },
  { id: "r9", code: "R9", name: "Region 9 (Bali Nusra)" },
  { id: "r10", code: "R10", name: "Region 10 (Kalimantan, Sulawesi, Maluku, Papua)" },
];

export const SEED_DIVISIONS: Division[] = [
  { id: "d-bph", code: "BPH", name: "BPH (Badan Pengurus Harian)" },
  { id: "d-ep", code: "EP", name: "Event Project (EP)" },
  { id: "d-hr", code: "HR", name: "Human Resources (HR)" },
  { id: "d-pr", code: "PR", name: "Public Relations (PR)" },
  { id: "d-sm", code: "SM", name: "Social Media (SM)" },
  { id: "d-pic", code: "PIC", name: "PIC Kota" },
];

export const SEED_PERIODS: EvaluationPeriod[] = [
  {
    id: "p-aug",
    name: "Agustus 2026",
    type: "MONTHLY_KPI",
    month_index: 1,
    start_date: "2026-08-28",
    due_date: "2026-08-31",
    status: "LOCKED",
  },
  {
    id: "p-sep",
    name: "September 2026",
    type: "MONTHLY_KPI",
    month_index: 2,
    start_date: "2026-09-28",
    due_date: "2026-09-30",
    status: "LOCKED",
  },
  {
    id: "p-oct",
    name: "Oktober 2026",
    type: "MONTHLY_KPI",
    month_index: 3,
    start_date: "2026-10-28",
    due_date: "2026-10-31",
    status: "LOCKED",
  },
  {
    id: "p-nov",
    name: "November 2026",
    type: "MONTHLY_KPI",
    month_index: 4,
    start_date: "2026-11-28",
    due_date: "2026-11-30",
    status: "LOCKED",
  },
  {
    id: "p-dec",
    name: "Desember 2026",
    type: "MONTHLY_KPI",
    month_index: 5,
    start_date: "2026-12-28",
    due_date: "2026-12-31",
    status: "OPEN",
  },
  {
    id: "p-app",
    name: "Appraisal 6-Bulanan (Batch 4)",
    type: "PERFORMANCE_APPRAISAL",
    month_index: 6,
    start_date: "2026-12-20",
    due_date: "2027-01-05",
    status: "OPEN",
  },
];

export const SEED_CORE_INDICATORS: KpiIndicator[] = [
  // Planning (20%)
  { id: "c-01", category: "CORE", division_id: null, region_id: null, competency: "Planning", description: "Menyusun rencana kerja bulanan selaras dengan OKR NovoClub Batch 4", target_pct: 100, weight_pct: 7, sort_order: 1, is_locked: true },
  { id: "c-02", category: "CORE", division_id: null, region_id: null, competency: "Planning", description: "Menetapkan timeline tugas pribadi dan target penyelesaian yang realistis", target_pct: 100, weight_pct: 7, sort_order: 2, is_locked: true },
  { id: "c-03", category: "CORE", division_id: null, region_id: null, competency: "Planning", description: "Mengidentifikasi risiko dan menyiapkan mitigasi sebelum eksekusi program", target_pct: 100, weight_pct: 6, sort_order: 3, is_locked: true },
  // Execution (25%)
  { id: "c-04", category: "CORE", division_id: null, region_id: null, competency: "Execution", description: "Menjalankan program/tugas sesuai standar operasional (SOP) ParagonCorp", target_pct: 100, weight_pct: 7, sort_order: 4, is_locked: true },
  { id: "c-05", category: "CORE", division_id: null, region_id: null, competency: "Execution", description: "Ketepatan waktu penyelesaian tugas (on-time delivery)", target_pct: 100, weight_pct: 6, sort_order: 5, is_locked: true },
  { id: "c-06", category: "CORE", division_id: null, region_id: null, competency: "Execution", description: "Inisiatif dan proaktif dalam menyelesaikan hambatan di lapangan", target_pct: 100, weight_pct: 6, sort_order: 6, is_locked: true },
  { id: "c-07", category: "CORE", division_id: null, region_id: null, competency: "Execution", description: "Kepatuhan pelaporan progres mingguan pada kanal komunikasi resmi", target_pct: 100, weight_pct: 6, sort_order: 7, is_locked: true },
  // Result (25%)
  { id: "c-08", category: "CORE", division_id: null, region_id: null, competency: "Result", description: "Kualitas hasil kerja memenuhi ekspektasi Head of Division & Partner", target_pct: 100, weight_pct: 8, sort_order: 8, is_locked: true },
  { id: "c-09", category: "CORE", division_id: null, region_id: null, competency: "Result", description: "Dampak nyata program terhadap engagement atau KPI target region", target_pct: 100, weight_pct: 6, sort_order: 9, is_locked: true },
  { id: "c-10", category: "CORE", division_id: null, region_id: null, competency: "Result", description: "Kelengkapan dokumentasi pasca-kegiatan (LPJ, foto, data peserta)", target_pct: 100, weight_pct: 6, sort_order: 10, is_locked: true },
  { id: "c-11", category: "CORE", division_id: null, region_id: null, competency: "Result", description: "Kemampuan melakukan evaluasi & perbaikan berkelanjutan (continuous improvement)", target_pct: 100, weight_pct: 5, sort_order: 11, is_locked: true },
  // Team Coordination (15%)
  { id: "c-12", category: "CORE", division_id: null, region_id: null, competency: "Team Coordination", description: "Responsivitas komunikasi dalam koordinasi internal divisi", target_pct: 100, weight_pct: 5, sort_order: 12, is_locked: true },
  { id: "c-13", category: "CORE", division_id: null, region_id: null, competency: "Team Coordination", description: "Kolaborasi lintas divisi di dalam region maupun Star Team", target_pct: 100, weight_pct: 5, sort_order: 13, is_locked: true },
  { id: "c-14", category: "CORE", division_id: null, region_id: null, competency: "Team Coordination", description: "Sikap saling membantu dan menjaga budaya kerja positif NovoClub", target_pct: 100, weight_pct: 5, sort_order: 14, is_locked: true },
  // Absence (15%)
  { id: "c-15", category: "CORE", division_id: null, region_id: null, competency: "Absence", description: "Kehadiran pada rapat rutin divisi & townhall region", target_pct: 100, weight_pct: 5, sort_order: 15, is_locked: true },
  { id: "c-16", category: "CORE", division_id: null, region_id: null, competency: "Absence", description: "Ketepatan waktu hadir (punctuality) dalam agenda resmi", target_pct: 100, weight_pct: 5, sort_order: 16, is_locked: true },
  { id: "c-17", category: "CORE", division_id: null, region_id: null, competency: "Absence", description: "Komitmen & keterlibatan aktif hingga akhir periode penilaian", target_pct: 100, weight_pct: 5, sort_order: 17, is_locked: true },
];

export const SEED_DIVISION_INDICATORS: KpiIndicator[] = [
  // Event Project Region 5 (15 Butir = 100%)
  { id: "ep-01", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Planning", description: "Merancang konsep acara & alur rundown detail yang inovatif", target_pct: 100, weight_pct: 7, sort_order: 1, is_locked: false },
  { id: "ep-02", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Planning", description: "Menyusun teks MC, cue card & kebutuhan teknis hari-H", target_pct: 100, weight_pct: 7, sort_order: 2, is_locked: false },
  { id: "ep-03", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Planning", description: "Menyusun RAB acara & pembagian PIC panitia tepat waktu", target_pct: 100, weight_pct: 6, sort_order: 3, is_locked: false },
  { id: "ep-04", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Execution", description: "Eksekusi technical meeting & gladi bersih sebelum acara", target_pct: 100, weight_pct: 8, sort_order: 4, is_locked: false },
  { id: "ep-05", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Execution", description: "Ketepatan manajemen waktu rundown saat hari-H (timekeeping)", target_pct: 100, weight_pct: 8, sort_order: 5, is_locked: false },
  { id: "ep-06", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Execution", description: "Penanganan kendala teknis & koordinasi vendor/venue di lokasi", target_pct: 100, weight_pct: 7, sort_order: 6, is_locked: false },
  { id: "ep-07", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Execution", description: "Pengelolaan registrasi & hospitality peserta/pembicara", target_pct: 100, weight_pct: 7, sort_order: 7, is_locked: false },
  { id: "ep-08", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Result", description: "Pencapaian target jumlah peserta hadir (>= 85% dari target)", target_pct: 100, weight_pct: 7, sort_order: 8, is_locked: false },
  { id: "ep-09", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Result", description: "Skor kepuasan peserta (CSAT / feedback form >= 4.3/5.0)", target_pct: 100, weight_pct: 6, sort_order: 9, is_locked: false },
  { id: "ep-10", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Result", description: "Efisiensi penggunaan anggaran acara sesuai RAB disetujui", target_pct: 100, weight_pct: 6, sort_order: 10, is_locked: false },
  { id: "ep-11", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Result", description: "Penyelesaian laporan pertanggungjawaban (LPJ) maksimal H+5", target_pct: 100, weight_pct: 6, sort_order: 11, is_locked: false },
  { id: "ep-12", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Team Coordination", description: "Sinkronisasi brief acara dengan Divisi SM & PR", target_pct: 100, weight_pct: 8, sort_order: 12, is_locked: false },
  { id: "ep-13", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Team Coordination", description: "Keaktifan mendukung agenda event lintas kota di Region 5", target_pct: 100, weight_pct: 7, sort_order: 13, is_locked: false },
  { id: "ep-14", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Absence", description: "Kehadiran aktif di rapat persiapan event mingguan", target_pct: 100, weight_pct: 5, sort_order: 14, is_locked: false },
  { id: "ep-15", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Absence", description: "Kehadiran penuh pada hari-H pelaksanaan event divisi", target_pct: 100, weight_pct: 5, sort_order: 15, is_locked: false },
];

const r5 = SEED_REGIONS[4]; // Region 5 (Jawa Tengah)
const dBph = SEED_DIVISIONS[0];
const dEp = SEED_DIVISIONS[1];
const dHr = SEED_DIVISIONS[2];
const dPr = SEED_DIVISIONS[3];
const dSm = SEED_DIVISIONS[4];
const dPic = SEED_DIVISIONS[5];

export const SEED_USERS: AppUser[] = [
  // Star Team Pusat
  {
    id: "u-hrd-star",
    novo_id: "NOVO4-10001",
    name: "Aulia Rahman",
    email: "aulia.hrdstar@novoclub.id",
    job_title: "HRD Star Team",
    is_active: true,
    roles: [{ id: "ur-star-1", user_id: "u-hrd-star", role_type: "HRD_STAR", region_id: null, division_id: null, is_primary: true }],
  },
  {
    id: "u-head-star",
    novo_id: "NOVO4-10002",
    name: "Nadia Kusuma",
    email: "nadia.headstar@novoclub.id",
    job_title: "Head of Star Team",
    is_active: true,
    roles: [{ id: "ur-star-2", user_id: "u-head-star", role_type: "HEAD_STAR", region_id: null, division_id: null, is_primary: true }],
  },

  // === REGION 5 (JAWA TENGAH) — 26 ANGGOTA RESMI DARI DATABASE ===
  // 1-5: BPH
  {
    id: "u-r5-1",
    novo_id: "NOVO4-32934",
    name: "Mabrur Mubarak",
    email: "kuruizenin@gmail.com",
    job_title: "Head of Region 5 • Semarang (UNNES)",
    is_active: true,
    roles: [{ id: "ur-r5-1", user_id: "u-r5-1", role_type: "HOR", region_id: "r5", division_id: "d-bph", is_primary: true, region: r5, division: dBph }],
  },
  {
    id: "u-r5-2",
    novo_id: "NOVO4-35801",
    name: "Sekar Adhi Purnaningrum",
    email: "radhadhi27@gmail.com",
    job_title: "Vice Head of Region 5 • Semarang (UNDIP)",
    is_active: true,
    roles: [{ id: "ur-r5-2", user_id: "u-r5-2", role_type: "HOR", region_id: "r5", division_id: "d-bph", is_primary: true, region: r5, division: dBph }],
  },
  {
    id: "u-r5-3",
    novo_id: "NOVO4-36325",
    name: "Syifa Fauziyah",
    email: "fauziyahsyifa498@gmail.com",
    job_title: "Treasurer (BPH) • Semarang (UNDIP)",
    is_active: true,
    roles: [{ id: "ur-r5-3", user_id: "u-r5-3", role_type: "STAFF", region_id: "r5", division_id: "d-bph", is_primary: true, region: r5, division: dBph }],
  },
  {
    id: "u-r5-4",
    novo_id: "NOVO4-31346",
    name: "Fauzia Nayla Putri",
    email: "fauzianayla323@gmail.com",
    job_title: "Secretary (BPH) • Solo (UT Surakarta)",
    is_active: true,
    roles: [{ id: "ur-r5-4", user_id: "u-r5-4", role_type: "STAFF", region_id: "r5", division_id: "d-bph", is_primary: true, region: r5, division: dBph }],
  },
  {
    id: "u-r5-5",
    novo_id: "NOVO4-30927",
    name: "Elisa Defitri Yanti",
    email: "elisadefitriyanti@gmail.com",
    job_title: "Secretary (BPH) • Semarang (UNDIP)",
    is_active: true,
    roles: [{ id: "ur-r5-5", user_id: "u-r5-5", role_type: "STAFF", region_id: "r5", division_id: "d-bph", is_primary: true, region: r5, division: dBph }],
  },

  // 6-8: Public Relations (PR)
  {
    id: "u-r5-6",
    novo_id: "NOVO4-34428",
    name: "Nisa Mardiani",
    email: "nisamardiani310@gmail.com",
    job_title: "Head of Division PR • Semarang (UNDIP)",
    is_active: true,
    roles: [{ id: "ur-r5-6", user_id: "u-r5-6", role_type: "HEAD_DIV_REGION", region_id: "r5", division_id: "d-pr", is_primary: true, region: r5, division: dPr }],
  },
  {
    id: "u-r5-7",
    novo_id: "NOVO4-29953",
    name: "Aziz Eka Ananta",
    email: "azizgarox@gmail.com",
    job_title: "Staff PR • Semarang (UNDIP)",
    is_active: true,
    roles: [{ id: "ur-r5-7", user_id: "u-r5-7", role_type: "STAFF", region_id: "r5", division_id: "d-pr", is_primary: true, region: r5, division: dPr }],
  },
  {
    id: "u-r5-8",
    novo_id: "NOVO4-33157",
    name: "Melia Fatika Sari",
    email: "fatikasarimelia@gmail.com",
    job_title: "Staff PR • Purwokerto (UNSOED)",
    is_active: true,
    roles: [{ id: "ur-r5-8", user_id: "u-r5-8", role_type: "STAFF", region_id: "r5", division_id: "d-pr", is_primary: true, region: r5, division: dPr }],
  },

  // 9-12: Social Media (SM)
  {
    id: "u-r5-9",
    novo_id: "NOVO4-32228",
    name: "Izdihar Yasmin Nazihah",
    email: "izdiharyasmin2@gmail.com",
    job_title: "Head of Division SM • Semarang (UDINUS)",
    is_active: true,
    roles: [{ id: "ur-r5-9", user_id: "u-r5-9", role_type: "HEAD_DIV_REGION", region_id: "r5", division_id: "d-sm", is_primary: true, region: r5, division: dSm }],
  },
  {
    id: "u-r5-10",
    novo_id: "NOVO4-33406",
    name: "Muhammad Hilmi Munfaiz",
    email: "hilmimunfaiz@gmail.com",
    job_title: "Staff SM • Solo (ISI Surakarta)",
    is_active: true,
    roles: [{ id: "ur-r5-10", user_id: "u-r5-10", role_type: "STAFF", region_id: "r5", division_id: "d-sm", is_primary: true, region: r5, division: dSm }],
  },
  {
    id: "u-r5-11",
    novo_id: "NOVO4-28532",
    name: "Adna Arundati",
    email: "adnaputri27@gmail.com",
    job_title: "Staff SM • Semarang (UNDIP)",
    is_active: true,
    roles: [{ id: "ur-r5-11", user_id: "u-r5-11", role_type: "STAFF", region_id: "r5", division_id: "d-sm", is_primary: true, region: r5, division: dSm }],
  },
  {
    id: "u-r5-12",
    novo_id: "NOVO4-28629",
    name: "Ahmad Fajril Falah",
    email: "feryahmadfajrilfalah21@gmail.com",
    job_title: "Staff SM • Semarang (Polines)",
    is_active: true,
    roles: [{ id: "ur-r5-12", user_id: "u-r5-12", role_type: "STAFF", region_id: "r5", division_id: "d-sm", is_primary: true, region: r5, division: dSm }],
  },

  // 13-16: Human Resources (HR / HRD Region 5)
  {
    id: "u-r5-13",
    novo_id: "NOVO4-34217",
    name: "Nayla Ilman",
    email: "naylailman05@gmail.com",
    job_title: "Head of Division HR / HRD Region 5 • Semarang (UNDIP)",
    is_active: true,
    roles: [
      { id: "ur-r5-13a", user_id: "u-r5-13", role_type: "HRD_REGION", region_id: "r5", division_id: "d-hr", is_primary: true, region: r5, division: dHr },
      { id: "ur-r5-13b", user_id: "u-r5-13", role_type: "HEAD_DIV_REGION", region_id: "r5", division_id: "d-hr", is_primary: false, region: r5, division: dHr },
    ],
  },
  {
    id: "u-r5-14",
    novo_id: "NOVO4-29324",
    name: "Aniqah Zahra",
    email: "aniqah.182007@gmail.com",
    job_title: "Staff HR • Semarang (UNIKA Soegijapranata)",
    is_active: true,
    roles: [{ id: "ur-r5-14", user_id: "u-r5-14", role_type: "STAFF", region_id: "r5", division_id: "d-hr", is_primary: true, region: r5, division: dHr }],
  },
  {
    id: "u-r5-15",
    novo_id: "NOVO4-31381",
    name: "Febiola Nainasika",
    email: "febiioollaa@gmail.com",
    job_title: "Staff HR • Semarang (Polines)",
    is_active: true,
    roles: [{ id: "ur-r5-15", user_id: "u-r5-15", role_type: "STAFF", region_id: "r5", division_id: "d-hr", is_primary: true, region: r5, division: dHr }],
  },
  {
    id: "u-r5-16",
    novo_id: "NOVO4-36875",
    name: "Yasmin Atiya Nirwana",
    email: "yasminnirwana95@gmail.com",
    job_title: "Staff HR • Semarang (UNDIP)",
    is_active: true,
    roles: [{ id: "ur-r5-16", user_id: "u-r5-16", role_type: "STAFF", region_id: "r5", division_id: "d-hr", is_primary: true, region: r5, division: dHr }],
  },

  // 17-21: Event Project (EP)
  {
    id: "u-r5-17",
    novo_id: "NOVO4-33270",
    name: "Mohamad Nur Rohman",
    email: "nurrhmn2084@gmail.com",
    job_title: "Head of Division EP • Solo (UNS)",
    is_active: true,
    roles: [
      { id: "ur-r5-17a", user_id: "u-r5-17", role_type: "HEAD_DIV_REGION", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp },
      { id: "ur-r5-17b", user_id: "u-r5-17", role_type: "HEAD_DIV_STAR", region_id: null, division_id: "d-ep", is_primary: false, division: dEp },
    ],
  },
  {
    id: "u-r5-18",
    novo_id: "NOVO4-31890",
    name: "Hazel Farel Akmal",
    email: "hazelfarel0201@gmail.com",
    job_title: "Staff EP • Purwokerto (UNSOED)",
    is_active: true,
    roles: [{ id: "ur-r5-18", user_id: "u-r5-18", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },
  {
    id: "u-r5-19",
    novo_id: "NOVO4-35786",
    name: "Sayyida Zidna Nadhifatul'Ulya",
    email: "sayyidazidnaaa@gmail.com",
    job_title: "Staff EP • Pekalongan (UNIKAL)",
    is_active: true,
    roles: [{ id: "ur-r5-19", user_id: "u-r5-19", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },
  {
    id: "u-r5-20",
    novo_id: "NOVO4-36839",
    name: "Wisnu Alayya",
    email: "wisnualayya0@gmail.com",
    job_title: "Staff EP • Semarang (UDINUS)",
    is_active: true,
    roles: [{ id: "ur-r5-20", user_id: "u-r5-20", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },
  {
    id: "u-r5-21",
    novo_id: "NOVO4-34243",
    name: "Nayla Salwa Kamiza Harahap",
    email: "naylakamiz@gmail.com",
    job_title: "Staff EP • Solo (UNS)",
    is_active: true,
    roles: [{ id: "ur-r5-21", user_id: "u-r5-21", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },

  // 22-26: PIC Kota (Semarang, Tegal, Purwokerto, Pekalongan, Solo)
  {
    id: "u-r5-22",
    novo_id: "NOVO4-28798",
    name: "Alan Maris Samuil",
    email: "alansamuil01@gmail.com",
    job_title: "PIC Semarang • UNDIP",
    is_active: true,
    roles: [{ id: "ur-r5-22", user_id: "u-r5-22", role_type: "STAFF", region_id: "r5", division_id: "d-pic", is_primary: true, region: r5, division: dPic }],
  },
  {
    id: "u-r5-23",
    novo_id: "NOVO4-33278",
    name: "Mohammad Kamal Bustami",
    email: "kamalbustami38@gmail.com",
    job_title: "PIC Tegal • Univ. Harkat Negeri",
    is_active: true,
    roles: [{ id: "ur-r5-23", user_id: "u-r5-23", role_type: "STAFF", region_id: "r5", division_id: "d-pic", is_primary: true, region: r5, division: dPic }],
  },
  {
    id: "u-r5-24",
    novo_id: "NOVO4-33460",
    name: "Muhammad Rayhan",
    email: "mraihan2556@gmail.com",
    job_title: "PIC Purwokerto • UIN Saizu",
    is_active: true,
    roles: [{ id: "ur-r5-24", user_id: "u-r5-24", role_type: "STAFF", region_id: "r5", division_id: "d-pic", is_primary: true, region: r5, division: dPic }],
  },
  {
    id: "u-r5-25",
    novo_id: "NOVO4-29982",
    name: "Azkia Nuril Ula",
    email: "azkianurilula@gmail.com",
    job_title: "PIC Pekalongan • UIN Gusdur",
    is_active: true,
    roles: [{ id: "ur-r5-25", user_id: "u-r5-25", role_type: "STAFF", region_id: "r5", division_id: "d-pic", is_primary: true, region: r5, division: dPic }],
  },
  {
    id: "u-r5-26",
    novo_id: "NOVO4-32386",
    name: "Kana Afanin Ridha",
    email: "kanaafaninr@gmail.com",
    job_title: "PIC Solo • UIN Raden Mas Said",
    is_active: true,
    roles: [{ id: "ur-r5-26", user_id: "u-r5-26", role_type: "STAFF", region_id: "r5", division_id: "d-pic", is_primary: true, region: r5, division: dPic }],
  },
];

export const SEED_SUBMISSIONS: KpiSubmission[] = [
  {
    id: "sub-ep-r5-dec",
    period_id: "p-dec",
    division_id: "d-ep",
    region_id: "r5",
    evaluator_id: "u-r5-17",
    status: "DRAFT",
    updated_at: "2026-12-20T12:10:00Z",
    audit_logs: [
      {
        id: "al-1",
        submission_id: "sub-ep-r5-dec",
        actor_id: "u-r5-17",
        actor_name: "Mohamad Nur Rohman",
        from_status: "OPEN",
        to_status: "DRAFT",
        notes: "Memulai pengisian draft KPI EP Region 5 Desember 2026",
        created_at: "2026-12-20T12:10:00Z",
      },
    ],
  },
  {
    id: "sub-hr-r5-dec",
    period_id: "p-dec",
    division_id: "d-hr",
    region_id: "r5",
    evaluator_id: "u-r5-13",
    status: "VERIFIED_REGION",
    submitted_at: "2026-12-19T14:00:00Z",
    reviewed_by: "u-r5-1",
    reviewed_at: "2026-12-19T16:30:00Z",
    updated_at: "2026-12-19T16:30:00Z",
    audit_logs: [
      {
        id: "al-2",
        submission_id: "sub-hr-r5-dec",
        actor_id: "u-r5-13",
        actor_name: "Nayla Ilman",
        from_status: "DRAFT",
        to_status: "SUBMITTED",
        created_at: "2026-12-19T14:00:00Z",
      },
      {
        id: "al-3",
        submission_id: "sub-hr-r5-dec",
        actor_id: "u-r5-1",
        actor_name: "Mabrur Mubarak",
        from_status: "SUBMITTED",
        to_status: "VERIFIED_REGION",
        notes: "Data staf HR Region 5 lengkap",
        created_at: "2026-12-19T16:30:00Z",
      },
    ],
  },
  {
    id: "sub-sm-r5-dec",
    period_id: "p-dec",
    division_id: "d-sm",
    region_id: "r5",
    evaluator_id: "u-r5-9",
    status: "SUBMITTED",
    submitted_at: "2026-12-20T09:15:00Z",
    updated_at: "2026-12-20T09:15:00Z",
    audit_logs: [
      {
        id: "al-4",
        submission_id: "sub-sm-r5-dec",
        actor_id: "u-r5-9",
        actor_name: "Izdihar Yasmin Nazihah",
        from_status: "DRAFT",
        to_status: "SUBMITTED",
        created_at: "2026-12-20T09:15:00Z",
      },
    ],
  },
  {
    id: "sub-pr-r5-dec",
    period_id: "p-dec",
    division_id: "d-pr",
    region_id: "r5",
    evaluator_id: "u-r5-6",
    status: "REVISION_NEEDED",
    revision_notes: "Mohon lengkapi catatan kendala pada indikator kolaborasi eksternal.",
    submitted_at: "2026-12-18T11:00:00Z",
    reviewed_by: "u-r5-13",
    reviewed_at: "2026-12-19T10:00:00Z",
    updated_at: "2026-12-19T10:00:00Z",
    audit_logs: [
      {
        id: "al-5",
        submission_id: "sub-pr-r5-dec",
        actor_id: "u-r5-13",
        actor_name: "Nayla Ilman",
        from_status: "SUBMITTED",
        to_status: "REVISION_NEEDED",
        notes: "Mohon lengkapi catatan kendala pada indikator kolaborasi eksternal.",
        created_at: "2026-12-19T10:00:00Z",
      },
    ],
  },
  {
    id: "sub-bph-r5-dec",
    period_id: "p-dec",
    division_id: "d-bph",
    region_id: "r5",
    evaluator_id: "u-r5-1",
    status: "DRAFT",
    updated_at: "2026-12-20T13:00:00Z",
    audit_logs: [
      {
        id: "al-6",
        submission_id: "sub-bph-r5-dec",
        actor_id: "u-r5-1",
        actor_name: "Mabrur Mubarak",
        from_status: "OPEN",
        to_status: "DRAFT",
        notes: "Penilaian HoR untuk HOD, Secretary, dan Treasurer Region 5",
        created_at: "2026-12-20T13:00:00Z",
      },
    ],
  },
];

function buildScoresForStaff(
  submissionId: string,
  staffId: string,
  coreBase: number,
  divBase: number,
  note?: string
): KpiScore[] {
  const scores: KpiScore[] = [];
  SEED_CORE_INDICATORS.forEach((ind, idx) => {
    const ach = Math.min(100, Math.max(0, coreBase + ((idx % 3) - 1) * 3));
    scores.push({
      id: `${submissionId}-${staffId}-${ind.id}`,
      submission_id: submissionId,
      staff_id: staffId,
      indicator_id: ind.id,
      achievement_pct: ach,
      weighted_score: Math.round(ind.weight_pct * (ach / 100) * 100) / 100,
      notes: idx === 0 ? note : undefined,
    });
  });
  SEED_DIVISION_INDICATORS.forEach((ind, idx) => {
    const ach = Math.min(100, Math.max(0, divBase + ((idx % 3) - 1) * 4));
    scores.push({
      id: `${submissionId}-${staffId}-${ind.id}`,
      submission_id: submissionId,
      staff_id: staffId,
      indicator_id: ind.id,
      achievement_pct: ach,
      weighted_score: Math.round(ind.weight_pct * (ach / 100) * 100) / 100,
    });
  });
  return scores;
}

export const SEED_SCORES: KpiScore[] = [
  // EP Region 5 (4 Staff)
  ...buildScoresForStaff("sub-ep-r5-dec", "u-r5-18", 89, 86, "Sangat kuat dalam koordinasi MC & rundown"),
  ...buildScoresForStaff("sub-ep-r5-dec", "u-r5-19", 84, 82, "Konsisten tepat waktu dalam penyusunan RAB"),
  ...buildScoresForStaff("sub-ep-r5-dec", "u-r5-20", 56, 53, "Bentrok jadwal kuliah; butuh pendampingan timekeeping"),
  ...buildScoresForStaff("sub-ep-r5-dec", "u-r5-21", 78, 76, "Progres baik, koordinasi Solo berjalan lancar"),
  // HR Region 5 (3 Staff)
  ...buildScoresForStaff("sub-hr-r5-dec", "u-r5-14", 86, 84, "Rekap absensi & onboarding region rapi"),
  ...buildScoresForStaff("sub-hr-r5-dec", "u-r5-15", 82, 80, "Aktif mendampingi evaluasi anggota"),
  ...buildScoresForStaff("sub-hr-r5-dec", "u-r5-16", 79, 77, "Koordinasi internal baik"),
  // SM Region 5 (3 Staff)
  ...buildScoresForStaff("sub-sm-r5-dec", "u-r5-10", 83, 81, "Desain visual & konten event konsisten"),
  ...buildScoresForStaff("sub-sm-r5-dec", "u-r5-11", 59, 55, "Reach konten turun; perlu kalender konten lebih awal"),
  ...buildScoresForStaff("sub-sm-r5-dec", "u-r5-12", 77, 75, "Produksi video reels tepat waktu"),
  // PR Region 5 (2 Staff)
  ...buildScoresForStaff("sub-pr-r5-dec", "u-r5-7", 80, 78, "Komunikasi eksternal kampus responsif"),
  ...buildScoresForStaff("sub-pr-r5-dec", "u-r5-8", 76, 74, "Menunggu follow up partner Purwokerto"),
  // BPH Region 5 (Secretary, Treasurer, HODs dinilai HoR)
  ...buildScoresForStaff("sub-bph-r5-dec", "u-r5-3", 88, 86, "Laporan kas & RAB Region 5 tertib"),
  ...buildScoresForStaff("sub-bph-r5-dec", "u-r5-4", 85, 84, "Notulensi rapat BPH & surat menyurat rapi"),
  ...buildScoresForStaff("sub-bph-r5-dec", "u-r5-5", 84, 83, "Administrasi region berjalan tepat waktu"),
  ...buildScoresForStaff("sub-bph-r5-dec", "u-r5-17", 89, 87, "Lead Event Project Region 5 solid"),
];

export const SEED_APPRAISALS: AppraisalResponse[] = [
  {
    id: "apr-1",
    period_id: "p-app",
    staff_id: "u-r5-18",
    evaluator_id: "u-r5-17",
    section: "A_INDIVIDUAL",
    item_key: "leadership_initiative",
    score_pct: 90,
    text_answer: "Mampu memimpin briefing panitia lokal dengan tenang.",
    updated_at: "2026-12-20T10:00:00Z",
  },
  {
    id: "apr-2",
    period_id: "p-app",
    staff_id: "u-r5-18",
    evaluator_id: "u-r5-18",
    section: "B_IND_FEEDBACK",
    item_key: "self_reflection",
    score_pct: null,
    text_answer: "Selama 5 bulan di Event Project Region 5, saya belajar manajemen risiko hari-H dan koordinasi lintas divisi.",
    updated_at: "2026-12-20T10:05:00Z",
  },
];

export const HISTORICAL_TREND_BY_STAFF: Record<string, { month: string; core: number; division: number; final: number }[]> = {
  "u-r5-18": [
    { month: "Agu", core: 80, division: 78, final: 79.0 },
    { month: "Sep", core: 83, division: 81, final: 82.0 },
    { month: "Okt", core: 85, division: 84, final: 84.5 },
    { month: "Nov", core: 87, division: 85, final: 86.0 },
  ],
  "u-r5-19": [
    { month: "Agu", core: 76, division: 74, final: 75.0 },
    { month: "Sep", core: 79, division: 78, final: 78.5 },
    { month: "Okt", core: 81, division: 80, final: 80.5 },
    { month: "Nov", core: 82, division: 81, final: 81.5 },
  ],
  "u-r5-20": [
    { month: "Agu", core: 70, division: 68, final: 69.0 },
    { month: "Sep", core: 67, division: 64, final: 65.5 },
    { month: "Okt", core: 63, division: 60, final: 61.5 },
    { month: "Nov", core: 58, division: 55, final: 56.5 },
  ],
  "u-r5-21": [
    { month: "Agu", core: 72, division: 70, final: 71.0 },
    { month: "Sep", core: 74, division: 72, final: 73.0 },
    { month: "Okt", core: 75, division: 73, final: 74.0 },
    { month: "Nov", core: 76, division: 75, final: 75.5 },
  ],
};
