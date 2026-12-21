-- ============================================================================
-- NovoClub Batch 4 — Seed Data (Pilot Region 5 - Event Project & Multi-Region)
-- ============================================================================

-- 1. Regions (10 Regions)
INSERT INTO regions (id, code, name) VALUES
  ('11111111-1111-1111-1111-111111111101', 'R1', 'Region 1 (Jakarta)'),
  ('11111111-1111-1111-1111-111111111102', 'R2', 'Region 2 (Bodetabek & Banten)'),
  ('11111111-1111-1111-1111-111111111103', 'R3', 'Region 3 (Jawa Barat)'),
  ('11111111-1111-1111-1111-111111111104', 'R4', 'Region 4 (Yogyakarta & Magelang)'),
  ('11111111-1111-1111-1111-111111111105', 'R5', 'Region 5 (Jawa Tengah)'),
  ('11111111-1111-1111-1111-111111111106', 'R6', 'Region 6 (Jawa Timur)'),
  ('11111111-1111-1111-1111-111111111107', 'R7', 'Region 7 (Sumatera Atas)'),
  ('11111111-1111-1111-1111-111111111108', 'R8', 'Region 8 (Sumatera Barat)'),
  ('11111111-1111-1111-1111-111111111109', 'R9', 'Region 9 (Bali Nusra)'),
  ('11111111-1111-1111-1111-111111111110', 'R10', 'Region 10 (Kalimantan, Sulawesi, Maluku, Papua)')
ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name;

-- 2. Divisions
INSERT INTO divisions (id, code, name) VALUES
  ('22222222-2222-2222-2222-222222222200', 'BPH', 'BPH (Badan Pengurus Harian)'),
  ('22222222-2222-2222-2222-222222222201', 'EP', 'Event Project (EP)'),
  ('22222222-2222-2222-2222-222222222202', 'HR', 'Human Resources (HR)'),
  ('22222222-2222-2222-2222-222222222203', 'SM', 'Social Media (SM)'),
  ('22222222-2222-2222-2222-222222222204', 'PR', 'Public Relations (PR)'),
  ('22222222-2222-2222-2222-222222222205', 'PIC', 'PIC Kota')
ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name;

-- 3. Evaluation Periods (Agustus - Desember 2026 + Appraisal 6-Bulanan)
INSERT INTO evaluation_periods (id, name, type, month_index, start_date, due_date, status) VALUES
  ('33333333-3333-3333-3333-333333333301', 'Agustus 2026', 'MONTHLY_KPI', 1, '2026-08-28', '2026-08-31', 'LOCKED'),
  ('33333333-3333-3333-3333-333333333302', 'September 2026', 'MONTHLY_KPI', 2, '2026-09-28', '2026-09-30', 'LOCKED'),
  ('33333333-3333-3333-3333-333333333303', 'Oktober 2026', 'MONTHLY_KPI', 3, '2026-10-28', '2026-10-31', 'LOCKED'),
  ('33333333-3333-3333-3333-333333333304', 'November 2026', 'MONTHLY_KPI', 4, '2026-11-28', '2026-11-30', 'LOCKED'),
  ('33333333-3333-3333-3333-333333333305', 'Desember 2026', 'MONTHLY_KPI', 5, '2026-12-28', '2026-12-31', 'OPEN'),
  ('33333333-3333-3333-3333-333333333306', 'Appraisal 6-Bulanan (Batch 4)', 'PERFORMANCE_APPRAISAL', 6, '2026-12-20', '2027-01-05', 'OPEN')
ON CONFLICT DO NOTHING;

-- 4. Core Indicators (17 Butir Terkunci HRD Star Team, Total Bobot = 100%)
INSERT INTO kpi_indicators (id, category, division_id, region_id, competency, description, target_pct, weight_pct, sort_order, is_locked) VALUES
  -- Planning (20%)
  ('44444444-4444-4444-4444-444444440001', 'CORE', NULL, NULL, 'Planning', 'Menyusun rencana kerja bulanan selaras dengan OKR NovoClub Batch 4', 100, 7, 1, true),
  ('44444444-4444-4444-4444-444444440002', 'CORE', NULL, NULL, 'Planning', 'Menetapkan timeline tugas pribadi dan target penyelesaian yang realistis', 100, 7, 2, true),
  ('44444444-4444-4444-4444-444444440003', 'CORE', NULL, NULL, 'Planning', 'Mengidentifikasi risiko dan menyiapkan mitigasi sebelum eksekusi program', 100, 6, 3, true),
  -- Execution (25%)
  ('44444444-4444-4444-4444-444444440004', 'CORE', NULL, NULL, 'Execution', 'Menjalankan program/tugas sesuai standar operasional (SOP) ParagonCorp', 100, 7, 4, true),
  ('44444444-4444-4444-4444-444444440005', 'CORE', NULL, NULL, 'Execution', 'Ketepatan waktu penyelesaian tugas (on-time delivery)', 100, 6, 5, true),
  ('44444444-4444-4444-4444-444444440006', 'CORE', NULL, NULL, 'Execution', 'Inisiatif dan proaktif dalam menyelesaikan hambatan di lapangan', 100, 6, 6, true),
  ('44444444-4444-4444-4444-444444440007', 'CORE', NULL, NULL, 'Execution', 'Kepatuhan pelaporan progres mingguan pada kanal komunikasi resmi', 100, 6, 7, true),
  -- Result (25%)
  ('44444444-4444-4444-4444-444444440008', 'CORE', NULL, NULL, 'Result', 'Kualitas hasil kerja memenuhi ekspektasi Head of Division & Partner', 100, 8, 8, true),
  ('44444444-4444-4444-4444-444444440009', 'CORE', NULL, NULL, 'Result', 'Dampak nyata program terhadap engagement atau KPI target region', 100, 6, 9, true),
  ('44444444-4444-4444-4444-444444440010', 'CORE', NULL, NULL, 'Result', 'Kelengkapan dokumentasi pasca-kegiatan (LPJ, foto, data peserta)', 100, 6, 10, true),
  ('44444444-4444-4444-4444-444444440011', 'CORE', NULL, NULL, 'Result', 'Kemampuan melakukan evaluasi & perbaikan berkelanjutan (continuous improvement)', 100, 5, 11, true),
  -- Team Coordination (15%)
  ('44444444-4444-4444-4444-444444440012', 'CORE', NULL, NULL, 'Team Coordination', 'Responsivitas komunikasi dalam koordinasi internal divisi', 100, 5, 12, true),
  ('44444444-4444-4444-4444-444444440013', 'CORE', NULL, NULL, 'Team Coordination', 'Kolaborasi lintas divisi di dalam region maupun Star Team', 100, 5, 13, true),
  ('44444444-4444-4444-4444-444444440014', 'CORE', NULL, NULL, 'Team Coordination', 'Sikap saling membantu dan menjaga budaya kerja positif NovoClub', 100, 5, 14, true),
  -- Absence & Commitment (15%)
  ('44444444-4444-4444-4444-444444440015', 'CORE', NULL, NULL, 'Absence', 'Kehadiran pada rapat rutin divisi & townhall region', 100, 5, 15, true),
  ('44444444-4444-4444-4444-444444440016', 'CORE', NULL, NULL, 'Absence', 'Ketepatan waktu hadir (punctuality) dalam agenda resmi', 100, 5, 16, true),
  ('44444444-4444-4444-4444-444444440017', 'CORE', NULL, NULL, 'Absence', 'Komitmen & keterlibatan aktif hingga akhir periode penilaian', 100, 5, 17, true)
ON CONFLICT DO NOTHING;

-- 5. Division Indicators — Event Project Region 5 (15 Butir, Total Bobot = 100%)
INSERT INTO kpi_indicators (id, category, division_id, region_id, competency, description, target_pct, weight_pct, sort_order, is_locked) VALUES
  -- Planning (20%)
  ('55555555-5555-5555-5555-555555550001', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Planning', 'Merancang konsep acara & alur rundown detail yang inovatif', 100, 7, 1, false),
  ('55555555-5555-5555-5555-555555550002', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Planning', 'Menyusun teks MC, cue card & kebutuhan teknis hari-H', 100, 7, 2, false),
  ('55555555-5555-5555-5555-555555550003', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Planning', 'Menyusun RAB acara & pembagian PIC panitia tepat waktu', 100, 6, 3, false),
  -- Execution (30%)
  ('55555555-5555-5555-5555-555555550004', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Execution', 'Eksekusi technical meeting & gladi bersih sebelum acara', 100, 8, 4, false),
  ('55555555-5555-5555-5555-555555550005', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Execution', 'Ketepatan manajemen waktu rundown saat hari-H (timekeeping)', 100, 8, 5, false),
  ('55555555-5555-5555-5555-555555550006', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Execution', 'Penanganan kendala teknis & koordinasi vendor/venue di lokasi', 100, 7, 6, false),
  ('55555555-5555-5555-5555-555555550007', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Execution', 'Pengelolaan registrasi & hospitality peserta/pembicara', 100, 7, 7, false),
  -- Result (25%)
  ('55555555-5555-5555-5555-555555550008', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Result', 'Pencapaian target jumlah peserta hadir (>= 85% dari target)', 100, 7, 8, false),
  ('55555555-5555-5555-5555-555555550009', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Result', 'Skor kepuasan peserta (CSAT / feedback form >= 4.3/5.0)', 100, 6, 9, false),
  ('55555555-5555-5555-5555-555555550010', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Result', 'Efisiensi penggunaan anggaran acara sesuai RAB disetujui', 100, 6, 10, false),
  ('55555555-5555-5555-5555-555555550011', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Result', 'Penyelesaian laporan pertanggungjawaban (LPJ) maksimal H+5', 100, 6, 11, false),
  -- Team Coordination (15%)
  ('55555555-5555-5555-5555-555555550012', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Team Coordination', 'Sinkronisasi brief acara dengan Divisi Media Sosial & Partnership', 100, 8, 12, false),
  ('55555555-5555-5555-5555-555555550013', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Team Coordination', 'Keaktifan mendukung agenda event lintas sub-tim Region 5', 100, 7, 13, false),
  -- Absence (10%)
  ('55555555-5555-5555-5555-555555550014', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Absence', 'Kehadiran aktif di rapat persiapan event mingguan', 100, 5, 14, false),
  ('55555555-5555-5555-5555-555555550015', 'DIVISION', '22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111105', 'Absence', 'Kehadiran penuh pada hari-H pelaksanaan event divisi', 100, 5, 15, false)
ON CONFLICT DO NOTHING;

-- 6. Sample Users (Pilot Region 5 & Star Team)
INSERT INTO users (id, novo_id, name, email, job_title, is_active) VALUES
  ('66666666-6666-6666-6666-666666660001', 'NOVO4-10001', 'Aulia Rahman', 'aulia.hrdstar@novoclub.id', 'HRD Star Team', true),
  ('66666666-6666-6666-6666-666666660002', 'NOVO4-10002', 'Nadia Kusuma', 'nadia.headstar@novoclub.id', 'Head of Star Team', true),
  ('66666666-6666-6666-6666-666666660003', 'NOVO4-50001', 'Raka Pratama', 'raka.hor5@novoclub.id', 'Head of Region 5', true),
  ('66666666-6666-6666-6666-666666660004', 'NOVO4-50002', 'Meisya Putri', 'meisya.hrd5@novoclub.id', 'HRD Region 5', true),
  ('66666666-6666-6666-6666-666666660005', 'NOVO4-50100', 'Bima Santoso', 'bima.event5@novoclub.id', 'Head of Div Event Project R5', true),
  -- Staff Event Project Region 5
  ('66666666-6666-6666-6666-666666660011', 'NOVO4-31890', 'Hazel Farel Akmal', 'hazel.akmal@novoclub.id', 'Staff Event Project (Jawa Tengah)', true),
  ('66666666-6666-6666-6666-666666660012', 'NOVO4-31891', 'Zidna Fathiya', 'zidna.fathiya@novoclub.id', 'Staff Event Project (Jawa Barat)', true),
  ('66666666-6666-6666-6666-666666660013', 'NOVO4-31892', 'Wisnu Wardhana', 'wisnu.wardhana@novoclub.id', 'Staff Event Project (Jawa Tengah)', true),
  ('66666666-6666-6666-6666-666666660014', 'NOVO4-31893', 'Nayla Azzahra', 'nayla.azzahra@novoclub.id', 'Staff Event Project (Jawa Barat)', true)
ON CONFLICT (novo_id) DO NOTHING;

-- 7. User Roles (including multi-role for Bima Santoso: HEAD_DIV_REGION + STAFF)
INSERT INTO user_roles (user_id, role_type, region_id, division_id, is_primary) VALUES
  ('66666666-6666-6666-6666-666666660001', 'HRD_STAR', NULL, NULL, true),
  ('66666666-6666-6666-6666-666666660002', 'HEAD_STAR', NULL, NULL, true),
  ('66666666-6666-6666-6666-666666660003', 'HOR', '11111111-1111-1111-1111-111111111105', NULL, true),
  ('66666666-6666-6666-6666-666666660004', 'HRD_REGION', '11111111-1111-1111-1111-111111111105', NULL, true),
  ('66666666-6666-6666-6666-666666660005', 'HEAD_DIV_REGION', '11111111-1111-1111-1111-111111111105', '22222222-2222-2222-2222-222222222201', true),
  ('66666666-6666-6666-6666-666666660005', 'HEAD_DIV_STAR', NULL, '22222222-2222-2222-2222-222222222201', false),
  ('66666666-6666-6666-6666-666666660011', 'STAFF', '11111111-1111-1111-1111-111111111105', '22222222-2222-2222-2222-222222222201', true),
  ('66666666-6666-6666-6666-666666660012', 'STAFF', '11111111-1111-1111-1111-111111111105', '22222222-2222-2222-2222-222222222201', true),
  ('66666666-6666-6666-6666-666666660013', 'STAFF', '11111111-1111-1111-1111-111111111105', '22222222-2222-2222-2222-222222222201', true),
  ('66666666-6666-6666-6666-666666660014', 'STAFF', '11111111-1111-1111-1111-111111111105', '22222222-2222-2222-2222-222222222201', true)
ON CONFLICT DO NOTHING;
