"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { getDefaultRouteForRole, ROLE_DESCRIPTIONS, ROLE_LABELS } from "@/lib/rbac";
import { RoleType } from "@/types/kpi";
import { Button, NovoLogo, SparkleIcon, StatusBadge } from "@/components/ui/primitives";
import { ArrowRight, CheckCircle2, Lock, Sparkles, UserPlus } from "lucide-react";

const ALL_ROLES: RoleType[] = [
  "HEAD_DIV_REGION",
  "HRD_REGION",
  "HOR",
  "HEAD_DIV_STAR",
  "HRD_STAR",
  "HEAD_STAR",
  "STAFF",
];

export default function AuthLandingPage() {
  const {
    isReady,
    currentUser,
    activeRole,
    regions,
    divisions,
    users,
    loginDemoUser,
    loginWithEmail,
    loginWithGoogle,
    signUpUser,
  } = useApp();
  const router = useRouter();

  const [tab, setTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("nurrhmn2084@gmail.com");
  const [error, setError] = useState<string | null>(null);

  // Sign Up 1x state
  const [fullName, setFullName] = useState("");
  const [novoId, setNovoId] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [roleType, setRoleType] = useState<RoleType>("HEAD_DIV_REGION");
  const [regionId, setRegionId] = useState("r5");
  const [divisionId, setDivisionId] = useState("d-ep");

  useEffect(() => {
    if (isReady && currentUser && activeRole) {
      router.replace(getDefaultRouteForRole(activeRole.role_type));
    }
  }, [isReady, currentUser, activeRole, router]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = loginWithEmail(email);
    if (!res.ok) setError(res.error ?? "Gagal login.");
  };

  const handleGoogleLogin = async () => {
    setError(null);
    const res = await loginWithGoogle();
    if (!res.ok) setError(res.error ?? "Gagal login dengan Google.");
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const needsRegion = !["HRD_STAR", "HEAD_STAR", "HEAD_DIV_STAR"].includes(roleType);
    const needsDivision = ["HEAD_DIV_REGION", "HEAD_DIV_STAR", "STAFF"].includes(roleType);

    const res = signUpUser({
      name: fullName,
      novo_id: novoId,
      email: signUpEmail,
      role_type: roleType,
      region_id: needsRegion ? regionId : null,
      division_id: needsDivision ? divisionId : null,
    });
    if (!res.ok) setError(res.error ?? "Gagal mendaftar.");
  };

  const needsRegion = !["HRD_STAR", "HEAD_STAR", "HEAD_DIV_STAR"].includes(roleType);
  const needsDivision = ["HEAD_DIV_REGION", "HEAD_DIV_STAR", "STAFF"].includes(roleType);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left 45% (5 cols on 12-col grid): NovoClub Hero Gradient + Sweeping Arcs + 4-point Sparkle */}
      <section className="relative lg:col-span-5 bg-novo-hero p-8 lg:p-12 flex flex-col justify-between overflow-hidden min-h-[340px]">
        {/* Sweeping Rounded Arcs matching Key Visual */}
        <div
          className="pointer-events-none absolute -right-28 -bottom-28 h-[420px] w-[420px] rounded-full border-[48px] border-white/25"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full border-[28px] border-white/20"
          aria-hidden="true"
        />
        <SparkleIcon className="pointer-events-none absolute right-12 top-16 h-8 w-8 text-[#E4FB3B]" />
        <SparkleIcon className="pointer-events-none absolute right-24 top-28 h-4 w-4 text-white/80" />

        <div className="relative z-10 flex items-center justify-between">
          <NovoLogo size="md" />
          <StatusBadge tone="lime" className="shadow-xs">
            <Sparkles className="h-3 w-3" /> Batch 4 • 2026
          </StatusBadge>
        </div>

        <div className="relative z-10 my-8 lg:my-0">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#E4FB3B] px-3 py-1 text-xs font-extrabold text-[#215AA8]">
            Innovative Leader • Single Source of Truth
          </p>
          <h1 className="font-display mt-4 text-3xl sm:text-4xl font-semibold text-[#215AA8] leading-tight">
            Berani Berinovasi,{" "}
            <span className="italic font-bold">Berdampak</span> Tanpa Batas.
          </h1>
          <p className="mt-4 max-w-md text-sm font-medium text-[#0F172A]/85 leading-relaxed">
            Sistem KPI Bulanan & Performance Appraisal terpusat pengganti Google Sheets dan Google Form. Setup staf & indikator cukup sekali per periode, nilai bulanan selesai dalam 1 layar.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
            <div className="rounded-xl bg-white/75 backdrop-blur-xs p-3 border border-white">
              <p className="text-xs font-bold text-[#215AA8]">Zero Double Entry</p>
              <p className="text-[11px] text-[#0F172A]/75 mt-0.5">
                Biodata staf & bobot tersimpan 1 batch penuh
              </p>
            </div>
            <div className="rounded-xl bg-white/75 backdrop-blur-xs p-3 border border-white">
              <p className="text-xs font-bold text-[#215AA8]">Auto-Save & RLS</p>
              <p className="text-[11px] text-[#0F172A]/75 mt-0.5">
                Draft aman, isolasi data ketat per Region
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs font-semibold text-[#215AA8]/90">
          Pilot Priority: Region 5 — Divisi Event Project (Jawa Barat & Jawa Tengah)
        </div>
      </section>

      {/* Right 55% (7 cols on 12-col grid): Login & 1x Sign Up Card */}
      <section className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10 lg:p-14 bg-white">
        <div className="w-full max-w-lg">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-semibold text-[#0F172A]">
              Portal Penilaian <span className="italic font-bold text-[#215AA8]">NovoClub</span>
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Masuk untuk langsung diarahkan ke workspace sesuai peran terdaftar.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#EDF5F7] p-1 mb-6">
            <button
              type="button"
              onClick={() => {
                setTab("login");
                setError(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                tab === "login"
                  ? "bg-white text-[#215AA8] shadow-xs"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              Masuk (Login)
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("signup");
                setError(null);
              }}
              className={`rounded-lg py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                tab === "signup"
                  ? "bg-white text-[#215AA8] shadow-xs"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              Daftar Awal (1x)
            </button>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-[#FECACA] bg-[#FEE2E2] px-4 py-3 text-xs font-semibold text-[#991B1B]">
              {error}
            </div>
          )}

          {tab === "login" ? (
            <div className="space-y-5">
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1.5">
                    Email Pengurus NovoClub
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@novoclub.id"
                    className="w-full rounded-[10px] border border-[#E2E8F0] px-3.5 py-2.5 text-sm focus:border-[#215AA8] focus:outline-none focus:ring-2 focus:ring-[#63B2ED]/30"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  <Lock className="h-4 w-4" />
                  Masuk ke Workspace
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-[#E2E8F0]" />
                <span className="mx-3 text-[11px] font-bold uppercase text-[#64748B]">
                  atau SSO Google
                </span>
                <div className="flex-grow border-t border-[#E2E8F0]" />
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={handleGoogleLogin}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                Lanjutkan dengan Google OAuth
              </Button>

              {/* Quick Demo Role Switcher for Pilot Testing */}
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#EDF5F7]/70 p-4">
                <p className="text-xs font-bold text-[#215AA8] mb-2">
                  Uji Coba Cepat — Pilih Akun Pilot Batch 4:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {users
                    .filter((u) =>
                      [
                        "u-r5-1",
                        "u-r5-13",
                        "u-r5-17",
                        "u-r5-6",
                        "u-r5-18",
                        "u-hrd-star",
                      ].includes(u.id)
                    )
                    .map((u) => {
                      const primary = u.roles[0];
                      return (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => loginDemoUser(u.id)}
                          className="flex flex-col items-start rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-left hover:border-[#215AA8] hover:bg-[#EDF5F7]/40 transition-colors cursor-pointer"
                        >
                          <span className="text-xs font-bold text-[#0F172A] truncate w-full">
                            {u.name}
                          </span>
                          <span className="text-[11px] font-semibold text-[#215AA8]">
                            {ROLE_LABELS[primary.role_type]}
                            {u.roles.length > 1 ? ` (+${u.roles.length - 1})` : ""}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="cth. Hazel Farel Akmal"
                    className="w-full rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#215AA8] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F172A] mb-1">
                    NOVO-ID (Unik)
                  </label>
                  <input
                    type="text"
                    required
                    value={novoId}
                    onChange={(e) => setNovoId(e.target.value)}
                    placeholder="NOVO4-31899"
                    className="w-full rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm uppercase tabular-nums focus:border-[#215AA8] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">
                  Email Aktif
                </label>
                <input
                  type="email"
                  required
                  value={signUpEmail}
                  onChange={(e) => setSignUpEmail(e.target.value)}
                  placeholder="nama@novoclub.id"
                  className="w-full rounded-[10px] border border-[#E2E8F0] px-3 py-2 text-sm focus:border-[#215AA8] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0F172A] mb-1">
                  Peran (Role)
                </label>
                <select
                  value={roleType}
                  onChange={(e) => setRoleType(e.target.value as RoleType)}
                  className="w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-2 text-sm focus:border-[#215AA8] focus:outline-none"
                >
                  {ALL_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {ROLE_LABELS[r]}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[11px] text-[#64748B]">
                  {ROLE_DESCRIPTIONS[roleType]}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {needsRegion && (
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Asal Region
                    </label>
                    <select
                      value={regionId}
                      onChange={(e) => setRegionId(e.target.value)}
                      className="w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-2 text-sm focus:border-[#215AA8] focus:outline-none"
                    >
                      {regions.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {needsDivision && (
                  <div>
                    <label className="block text-xs font-bold text-[#0F172A] mb-1">
                      Divisi
                    </label>
                    <select
                      value={divisionId}
                      onChange={(e) => setDivisionId(e.target.value)}
                      className="w-full rounded-[10px] border border-[#E2E8F0] bg-white px-3 py-2 text-sm focus:border-[#215AA8] focus:outline-none"
                    >
                      {divisions.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-2 rounded-xl bg-[#EDF5F7] p-3 text-xs text-[#215AA8]">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  Pendaftaran ini hanya dilakukan <strong>1 kali</strong>. Login berikutnya akan langsung masuk ke workspace peran Anda.
                </span>
              </div>

              <Button type="submit" className="w-full" size="lg">
                <UserPlus className="h-4 w-4" />
                Daftar & Simpan Peran
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
