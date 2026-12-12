"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

export function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-10">
      <div className="orb absolute h-80 w-80 rounded-full bg-violet-600" />
      <div className="glass relative w-full max-w-md rounded-3xl p-8">
        <Link href="/">
          <Logo />
        </Link>
        <h1 className="mt-9 text-2xl font-bold">{title}</h1>
        <p className="mt-2 mb-7 text-sm text-slate-400">{subtitle}</p>
        {children}
      </div>
    </main>
  );
}

export function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-2 block text-slate-300">{label}</span>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 outline-none focus:border-violet-400"
      />
    </label>
  );
}