"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export function NovoLogo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "sm"
      ? { width: 112, height: 34 }
      : size === "lg"
      ? { width: 168, height: 50 }
      : { width: 136, height: 42 };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-xl bg-white p-4",
        className
      )}
      style={{ padding: "16px" }}
    >
      <Image
        src="/images/logo-novoclub-2026.png"
        alt="NOVO CLUB by PARAGONCORP"
        width={dims.width}
        height={dims.height}
        className="h-auto w-auto object-contain"
        priority
      />
    </div>
  );
}

export function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
    </svg>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "lime" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[#215AA8] text-white hover:bg-[#194787] shadow-sm disabled:opacity-50",
    outline:
      "bg-white text-[#215AA8] border border-[#E2E8F0] hover:bg-[#EDF5F7] disabled:opacity-50",
    ghost:
      "bg-transparent text-[#0F172A] hover:bg-[#EDF5F7] disabled:opacity-50",
    // Contrast rule: never put white text on --novo-lime (#E4FB3B); always #215AA8 or #0F172A
    lime: "bg-[#E4FB3B] text-[#215AA8] font-bold hover:brightness-95 shadow-sm disabled:opacity-50",
    danger:
      "bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA] hover:bg-[#FECACA]/70 disabled:opacity-50",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-xs rounded-lg",
    md: "px-4 py-2.5 text-sm rounded-[10px]",
    lg: "px-5 py-3 text-sm rounded-[12px]",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({
  className,
  children,
  accentTop,
}: {
  className?: string;
  children: React.ReactNode;
  accentTop?: "cobalt" | "sky" | "lime";
}) {
  const accentClass =
    accentTop === "cobalt"
      ? "border-t-4 border-t-[#215AA8]"
      : accentTop === "sky"
      ? "border-t-4 border-t-[#63B2ED]"
      : accentTop === "lime"
      ? "border-t-4 border-t-[#E4FB3B]"
      : "";
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)]",
        accentClass,
        className
      )}
    >
      {children}
    </div>
  );
}

export function StatusBadge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "green" | "blue" | "amber" | "red" | "lime" | "neutral";
  className?: string;
}) {
  const tones = {
    green: "bg-[#DCFCE7] text-[#166534]",
    blue: "bg-[#DBEAFE] text-[#1E40AF]",
    amber: "bg-[#FEF3C7] text-[#92400E]",
    red: "bg-[#FEE2E2] text-[#991B1B]",
    // Contrast rule: #215AA8 text on lime gradient pill
    lime: "bg-novo-pill text-[#215AA8]",
    neutral: "bg-[#EDF5F7] text-[#0F172A]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div
        className={cn(
          "w-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto",
          maxWidth
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 mb-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0F172A]">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[#64748B]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EDF5F7] hover:text-[#0F172A]"
            aria-label="Tutup modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
