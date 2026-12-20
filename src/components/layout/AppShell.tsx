"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { formatRoleScope, getNavItemsForRole, ROLE_LABELS } from "@/lib/rbac";
import { NovoLogo, SparkleIcon } from "@/components/ui/primitives";
import {
  Award,
  BarChart3,
  CheckSquare,
  ChevronDown,
  ClipboardCheck,
  Database,
  LogOut,
  Menu,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ICONS = {
  dashboard: BarChart3,
  grading: ClipboardCheck,
  appraisal: Award,
  indicators: SlidersHorizontal,
  report: CheckSquare,
  master: Database,
};

export function AppShell({
  title,
  accentWord,
  children,
}: {
  title: string;
  accentWord?: string;
  children: React.ReactNode;
}) {
  const {
    isReady,
    currentUser,
    activeRole,
    switchRole,
    periods,
    activePeriod,
    setActivePeriodId,
    logout,
  } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  useEffect(() => {
    if (isReady && !currentUser) {
      router.replace("/");
    }
  }, [isReady, currentUser, router]);

  if (!isReady || !currentUser || !activeRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EDF5F7]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#63B2ED] border-t-[#215AA8]" />
          <p className="text-sm font-medium text-[#64748B]">Memuat workspace NovoClub...</p>
        </div>
      </div>
    );
  }

  const navItems = getNavItemsForRole(activeRole.role_type);

  const handleLogout = async () => {
    await logout();
    router.replace("/");
  };

  return (
    <div className="min-h-screen bg-[#EDF5F7] flex flex-col lg:flex-row">
      {/* Desktop Sidebar 240px */}
      <aside className="no-print hidden lg:flex lg:w-[240px] lg:shrink-0 lg:flex-col border-r border-[#E2E8F0] bg-white">
        <div className="flex items-center justify-center border-b border-[#E2E8F0] px-2 py-2">
          <NovoLogo size="sm" />
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
            Menu {ROLE_LABELS[activeRole.role_type]}
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = NAV_ICONS[item.icon];
              const basePath = item.href.split("?")[0];
              const isActive = pathname === basePath && !item.href.includes("?");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-[#215AA8] text-white shadow-xs"
                      : "text-[#0F172A] hover:bg-[#EDF5F7] hover:text-[#215AA8]"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#E2E8F0] p-4">
          <div className="rounded-xl bg-[#EDF5F7] p-3">
            <p className="text-[11px] font-bold text-[#215AA8] flex items-center gap-1">
              <SparkleIcon className="h-3.5 w-3.5 text-[#215AA8]" />
              Single Source of Truth
            </p>
            <p className="mt-1 text-[11px] text-[#64748B] leading-relaxed">
              Batch 4 • Pilot Region 5 Event Project & Multi-Region
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-72 flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-2">
              <NovoLogo size="sm" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-2 text-[#64748B] hover:bg-[#EDF5F7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-4">
              {navItems.map((item) => {
                const Icon = NAV_ICONS[item.icon];
                const isActive = pathname === item.href.split("?")[0];
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold",
                      isActive
                        ? "bg-[#215AA8] text-white"
                        : "text-[#0F172A] hover:bg-[#EDF5F7]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Navbar 64px */}
        <header className="no-print sticky top-0 z-30 flex min-h-[64px] flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 lg:px-6 py-2">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-[#0F172A] hover:bg-[#EDF5F7] lg:hidden"
              aria-label="Buka menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-display text-xl sm:text-2xl font-semibold text-[#0F172A] truncate">
              {title}{" "}
              {accentWord && (
                <span className="italic font-bold text-[#215AA8]">{accentWord}</span>
              )}
            </h1>

            {/* Active Period Pill (--grad-novo-pill with #215AA8 text) */}
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-novo-pill px-3 py-1 border border-[#E4FB3B]">
              <span className="text-[11px] font-bold text-[#215AA8]">Periode:</span>
              <select
                aria-label="Pilih Periode Aktif"
                value={activePeriod.id}
                onChange={(e) => setActivePeriodId(e.target.value)}
                className="bg-transparent text-xs font-bold text-[#215AA8] focus:outline-none cursor-pointer"
              >
                {periods.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.status === "OPEN" ? "Aktif" : "Terkunci"})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Multi-Role Switcher (no logout required) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setRoleMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#EDF5F7] px-3 py-1.5 text-xs font-bold text-[#215AA8] hover:border-[#63B2ED] transition-colors cursor-pointer"
              >
                <span className="max-w-[180px] truncate">{formatRoleScope(activeRole)}</span>
                {currentUser.roles.length > 1 && (
                  <span className="rounded-full bg-[#E4FB3B] px-1.5 py-0.5 text-[10px] font-extrabold text-[#215AA8]">
                    {currentUser.roles.length} Role
                  </span>
                )}
                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              </button>

              {roleMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-xl z-50">
                  <div className="px-3 py-2 border-b border-[#E2E8F0]">
                    <p className="text-xs font-bold text-[#0F172A]">{currentUser.name}</p>
                    <p className="text-[11px] text-[#64748B] tabular-nums">
                      {currentUser.novo_id} • {currentUser.email}
                    </p>
                  </div>
                  <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    Multi-Role Switcher (Tanpa Logout)
                  </p>
                  <div className="space-y-1">
                    {currentUser.roles.map((r) => {
                      const selected = r.id === activeRole.id;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            switchRole(r.id);
                            setRoleMenuOpen(false);
                          }}
                          className={cn(
                            "w-full text-left rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                            selected
                              ? "bg-[#215AA8] text-white"
                              : "text-[#0F172A] hover:bg-[#EDF5F7]"
                          )}
                        >
                          {formatRoleScope(r)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Avatar + Logout */}
            <div className="hidden md:flex items-center gap-2 pl-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#215AA8] text-xs font-bold text-white">
                {currentUser.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Keluar"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#64748B] hover:bg-[#FEE2E2] hover:text-[#991B1B] transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
