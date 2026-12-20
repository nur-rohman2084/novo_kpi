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
  { id: "r1", code: "R1", name: "Region 1 (Sumatera)" },
  { id: "r2", code: "R2", name: "Region 2 (Jabodetabek & Banten)" },
  { id: "r3", code: "R3", name: "Region 3 (Jawa Timur & Bali)" },
  { id: "r4", code: "R4", name: "Region 4 (Kalimantan & Sulawesi)" },
  { id: "r5", code: "R5", name: "Region 5 (Jawa Barat & Jawa Tengah)" },
];

export const SEED_DIVISIONS: Division[] = [
  { id: "d-ep", code: "EVENT_PROJECT", name: "Event Project" },
  { id: "d-hrd", code: "HRD", name: "HRD" },
  { id: "d-ms", code: "MEDIA_SOSIAL", name: "Media Sosial" },
  { id: "d-pt", code: "PARTNERSHIP", name: "Partnership" },
  { id: "d-pm", code: "PROJECT_MGMT", name: "Project Management" },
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
  // Event Project Region 5 (15 items = 100%)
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
  { id: "ep-12", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Team Coordination", description: "Sinkronisasi brief acara dengan Divisi Media Sosial & Partnership", target_pct: 100, weight_pct: 8, sort_order: 12, is_locked: false },
  { id: "ep-13", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Team Coordination", description: "Keaktifan mendukung agenda event lintas sub-tim Region 5", target_pct: 100, weight_pct: 7, sort_order: 13, is_locked: false },
  { id: "ep-14", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Absence", description: "Kehadiran aktif di rapat persiapan event mingguan", target_pct: 100, weight_pct: 5, sort_order: 14, is_locked: false },
  { id: "ep-15", category: "DIVISION", division_id: "d-ep", region_id: "r5", competency: "Absence", description: "Kehadiran penuh pada hari-H pelaksanaan event divisi", target_pct: 100, weight_pct: 5, sort_order: 15, is_locked: false },
];

const r5 = SEED_REGIONS[4];
const r2 = SEED_REGIONS[1];
const dEp = SEED_DIVISIONS[0];
const dHrd = SEED_DIVISIONS[1];
const dMs = SEED_DIVISIONS[2];
const dPt = SEED_DIVISIONS[3];

export const SEED_USERS: AppUser[] = [
  {
    id: "u-hrd-star",
    novo_id: "NOVO4-10001",
    name: "Aulia Rahman",
    email: "aulia.hrdstar@novoclub.id",
    job_title: "HRD Star Team",
    is_active: true,
    roles: [{ id: "ur-1", user_id: "u-hrd-star", role_type: "HRD_STAR", region_id: null, division_id: null, is_primary: true }],
  },
  {
    id: "u-head-star",
    novo_id: "NOVO4-10002",
    name: "Nadia Kusuma",
    email: "nadia.headstar@novoclub.id",
    job_title: "Head of Star Team",
    is_active: true,
    roles: [{ id: "ur-2", user_id: "u-head-star", role_type: "HEAD_STAR", region_id: null, division_id: null, is_primary: true }],
  },
  {
    id: "u-hor-5",
    novo_id: "NOVO4-50001",
    name: "Raka Pratama",
    email: "raka.hor5@novoclub.id",
    job_title: "Head of Region 5",
    is_active: true,
    roles: [{ id: "ur-3", user_id: "u-hor-5", role_type: "HOR", region_id: "r5", division_id: null, is_primary: true, region: r5 }],
  },
  {
    id: "u-hrd-5",
    novo_id: "NOVO4-50002",
    name: "Meisya Putri",
    email: "meisya.hrd5@novoclub.id",
    job_title: "HRD Region 5",
    is_active: true,
    roles: [{ id: "ur-4", user_id: "u-hrd-5", role_type: "HRD_REGION", region_id: "r5", division_id: null, is_primary: true, region: r5 }],
  },
  {
    id: "u-hod-ep5",
    novo_id: "NOVO4-50100",
    name: "Bima Santoso",
    email: "bima.event5@novoclub.id",
    job_title: "Head of Div Event Project R5",
    is_active: true,
    roles: [
      { id: "ur-5", user_id: "u-hod-ep5", role_type: "HEAD_DIV_REGION", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp },
      { id: "ur-6", user_id: "u-hod-ep5", role_type: "HEAD_DIV_STAR", region_id: null, division_id: "d-ep", is_primary: false, division: dEp },
      { id: "ur-6b", user_id: "u-hod-ep5", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: false, region: r5, division: dEp },
    ],
  },
  // Staff Event Project Region 5 (Pilot)
  {
    id: "u-stf-1",
    novo_id: "NOVO4-31890",
    name: "Hazel Farel Akmal",
    email: "hazel.akmal@novoclub.id",
    job_title: "Staff Event Project (Jawa Tengah)",
    is_active: true,
    roles: [{ id: "ur-11", user_id: "u-stf-1", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },
  {
    id: "u-stf-2",
    novo_id: "NOVO4-31891",
    name: "Zidna Fathiya",
    email: "zidna.fathiya@novoclub.id",
    job_title: "Staff Event Project (Jawa Barat)",
    is_active: true,
    roles: [{ id: "ur-12", user_id: "u-stf-2", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },
  {
    id: "u-stf-3",
    novo_id: "NOVO4-31892",
    name: "Wisnu Wardhana",
    email: "wisnu.wardhana@novoclub.id",
    job_title: "Staff Event Project (Jawa Tengah)",
    is_active: true,
    roles: [{ id: "ur-13", user_id: "u-stf-3", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },
  {
    id: "u-stf-4",
    novo_id: "NOVO4-31893",
    name: "Nayla Azzahra",
    email: "nayla.azzahra@novoclub.id",
    job_title: "Staff Event Project (Jawa Barat)",
    is_active: true,
    roles: [{ id: "ur-14", user_id: "u-stf-4", role_type: "STAFF", region_id: "r5", division_id: "d-ep", is_primary: true, region: r5, division: dEp }],
  },
  // Other Region 5 Divisions for rich Monitoring Dashboard
  {
    id: "u-stf-5",
    novo_id: "NOVO4-32001",
    name: "Tari Lestari",
    email: "tari.hrd5@novoclub.id",
    job_title: "Staff HRD Region 5",
    is_active: true,
    roles: [{ id: "ur-15", user_id: "u-stf-5", role_type: "STAFF", region_id: "r5", division_id: "d-hrd", is_primary: true, region: r5, division: dHrd }],
  },
  {
    id: "u-stf-6",
    novo_id: "NOVO4-32002",
    name: "Dimas Anggara",
    email: "dimas.ms5@novoclub.id",
    job_title: "Staff Media Sosial Region 5",
    is_active: true,
    roles: [{ id: "ur-16", user_id: "u-stf-6", role_type: "STAFF", region_id: "r5", division_id: "d-ms", is_primary: true, region: r5, division: dMs }],
  },
  {
    id: "u-stf-7",
    novo_id: "NOVO4-32003",
    name: "Salsa Nabila",
    email: "salsa.pt5@novoclub.id",
    job_title: "Staff Partnership Region 5",
    is_active: true,
    roles: [{ id: "ur-17", user_id: "u-stf-7", role_type: "STAFF", region_id: "r5", division_id: "d-pt", is_primary: true, region: r5, division: dPt }],
  },
  {
    id: "u-stf-8",
    novo_id: "NOVO4-21001",
    name: "Fajar Nugroho",
    email: "fajar.ep2@novoclub.id",
    job_title: "Staff Event Project Region 2",
    is_active: true,
    roles: [{ id: "ur-18", user_id: "u-stf-8", role_type: "STAFF", region_id: "r2", division_id: "d-ep", is_primary: true, region: r2, division: dEp }],
  },
];

export const SEED_SUBMISSIONS: KpiSubmission[] = [
  {
    id: "sub-ep-r5-dec",
    period_id: "p-dec",
    division_id: "d-ep",
    region_id: "r5",
    evaluator_id: "u-hod-ep5",
    status: "DRAFT",
    updated_at: "2026-12-20T12:10:00Z",
    audit_logs: [
      {
        id: "al-1",
        submission_id: "sub-ep-r5-dec",
        actor_id: "u-hod-ep5",
        actor_name: "Bima Santoso",
        from_status: "OPEN",
        to_status: "DRAFT",
        notes: "Memulai pengisian draft KPI Desember 2026",
        created_at: "2026-12-20T12:10:00Z",
      },
    ],
  },
  {
    id: "sub-hrd-r5-dec",
    period_id: "p-dec",
    division_id: "d-hrd",
    region_id: "r5",
    evaluator_id: "u-hrd-5",
    status: "VERIFIED_REGION",
    submitted_at: "2026-12-19T14:00:00Z",
    reviewed_by: "u-hor-5",
    reviewed_at: "2026-12-19T16:30:00Z",
    updated_at: "2026-12-19T16:30:00Z",
    audit_logs: [
      {
        id: "al-2",
        submission_id: "sub-hrd-r5-dec",
        actor_id: "u-hrd-5",
        actor_name: "Meisya Putri",
        from_status: "DRAFT",
        to_status: "SUBMITTED",
        created_at: "2026-12-19T14:00:00Z",
      },
      {
        id: "al-3",
        submission_id: "sub-hrd-r5-dec",
        actor_id: "u-hor-5",
        actor_name: "Raka Pratama",
        from_status: "SUBMITTED",
        to_status: "VERIFIED_REGION",
        notes: "Data lengkap & sesuai aktivitas Desember",
        created_at: "2026-12-19T16:30:00Z",
      },
    ],
  },
  {
    id: "sub-ms-r5-dec",
    period_id: "p-dec",
    division_id: "d-ms",
    region_id: "r5",
    evaluator_id: "u-hrd-5",
    status: "SUBMITTED",
    submitted_at: "2026-12-20T09:15:00Z",
    updated_at: "2026-12-20T09:15:00Z",
    audit_logs: [
      {
        id: "al-4",
        submission_id: "sub-ms-r5-dec",
        actor_id: "u-hrd-5",
        actor_name: "PIC Media Sosial R5",
        from_status: "DRAFT",
        to_status: "SUBMITTED",
        created_at: "2026-12-20T09:15:00Z",
      },
    ],
  },
  {
    id: "sub-pt-r5-dec",
    period_id: "p-dec",
    division_id: "d-pt",
    region_id: "r5",
    evaluator_id: "u-hrd-5",
    status: "REVISION_NEEDED",
    revision_notes: "Mohon lengkapi catatan kendala pada indikator MoU kampus.",
    submitted_at: "2026-12-18T11:00:00Z",
    reviewed_by: "u-hrd-5",
    reviewed_at: "2026-12-19T10:00:00Z",
    updated_at: "2026-12-19T10:00:00Z",
    audit_logs: [
      {
        id: "al-5",
        submission_id: "sub-pt-r5-dec",
        actor_id: "u-hrd-5",
        actor_name: "Meisya Putri",
        from_status: "SUBMITTED",
        to_status: "REVISION_NEEDED",
        notes: "Mohon lengkapi catatan kendala pada indikator MoU kampus.",
        created_at: "2026-12-19T10:00:00Z",
      },
    ],
  },
  {
    id: "sub-ep-r2-dec",
    period_id: "p-dec",
    division_id: "d-ep",
    region_id: "r2",
    evaluator_id: "u-hrd-star",
    status: "VERIFIED_REGION",
    submitted_at: "2026-12-19T12:00:00Z",
    reviewed_at: "2026-12-20T08:00:00Z",
    updated_at: "2026-12-20T08:00:00Z",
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
  // Desember 2026 — Event Project R5
  ...buildScoresForStaff("sub-ep-r5-dec", "u-stf-1", 89, 86, "Sangat kuat dalam koordinasi MC & rundown"),
  ...buildScoresForStaff("sub-ep-r5-dec", "u-stf-2", 83, 82, "Konsisten tepat waktu dalam penyusunan RAB"),
  ...buildScoresForStaff("sub-ep-r5-dec", "u-stf-3", 56, 52, "Bentrok jadwal UAS; butuh pendampingan timekeeping"),
  ...buildScoresForStaff("sub-ep-r5-dec", "u-stf-4", 76, 74, "Progres baik, perlu inisiatif lebih saat hari-H"),
  // Desember 2026 — Other R5 divisions & R2
  ...buildScoresForStaff("sub-hrd-r5-dec", "u-stf-5", 85, 84, "Rekap absensi & onboarding region rapi"),
  ...buildScoresForStaff("sub-ms-r5-dec", "u-stf-6", 59, 55, "Reach konten Reels turun; perlu kalender konten"),
  ...buildScoresForStaff("sub-pt-r5-dec", "u-stf-7", 79, 77, "Menunggu konfirmasi 2 sponsor kampus"),
  ...buildScoresForStaff("sub-ep-r2-dec", "u-stf-8", 86, 85, "Event Jabodetabek berjalan sesuai target"),
];

export const SEED_APPRAISALS: AppraisalResponse[] = [
  {
    id: "apr-1",
    period_id: "p-app",
    staff_id: "u-stf-1",
    evaluator_id: "u-hod-ep5",
    section: "A_INDIVIDUAL",
    item_key: "leadership_initiative",
    score_pct: 90,
    text_answer: "Mampu memimpin briefing panitia lokal dengan tenang.",
    updated_at: "2026-12-20T10:00:00Z",
  },
  {
    id: "apr-2",
    period_id: "p-app",
    staff_id: "u-stf-1",
    evaluator_id: "u-stf-1",
    section: "B_IND_FEEDBACK",
    item_key: "self_reflection",
    score_pct: null,
    text_answer: "Selama 5 bulan di Event Project Region 5, saya belajar manajemen risiko hari-H dan koordinasi lintas divisi.",
    updated_at: "2026-12-20T10:05:00Z",
  },
];

// Historical trend per staff (Agustus - November) for 6-month trend chart
export const HISTORICAL_TREND_BY_STAFF: Record<string, { month: string; core: number; division: number; final: number }[]> = {
  "u-stf-1": [
    { month: "Agu", core: 80, division: 78, final: 79.0 },
    { month: "Sep", core: 83, division: 81, final: 82.0 },
    { month: "Okt", core: 85, division: 84, final: 84.5 },
    { month: "Nov", core: 87, division: 85, final: 86.0 },
  ],
  "u-stf-2": [
    { month: "Agu", core: 76, division: 74, final: 75.0 },
    { month: "Sep", core: 79, division: 78, final: 78.5 },
    { month: "Okt", core: 81, division: 80, final: 80.5 },
    { month: "Nov", core: 82, division: 81, final: 81.5 },
  ],
  "u-stf-3": [
    { month: "Agu", core: 70, division: 68, final: 69.0 },
    { month: "Sep", core: 67, division: 64, final: 65.5 },
    { month: "Okt", core: 63, division: 60, final: 61.5 },
    { month: "Nov", core: 58, division: 55, final: 56.5 },
  ],
  "u-stf-4": [
    { month: "Agu", core: 72, division: 70, final: 71.0 },
    { month: "Sep", core: 74, division: 72, final: 73.0 },
    { month: "Okt", core: 75, division: 73, final: 74.0 },
    { month: "Nov", core: 76, division: 75, final: 75.5 },
  ],
};
