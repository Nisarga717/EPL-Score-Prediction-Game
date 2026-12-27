"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface AuthFormShellProps {
  title: string;
  subtitle: string;
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
  children: ReactNode;
}

export function AuthFormShell({
  title,
  subtitle,
  footerText,
  footerLinkLabel,
  footerHref,
  children,
}: AuthFormShellProps) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1">
        <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase">
          EPL Prediction Game
        </p>
        <h1 className="text-2xl font-bold text-neutral-900">{title}</h1>
        <p className="text-sm text-neutral-500">{subtitle}</p>
      </div>

      {children}

      <p className="mt-6 text-center text-sm text-neutral-600">
        {footerText}{" "}
        <Link href={footerHref} className="font-semibold text-neutral-900 underline">
          {footerLinkLabel}
        </Link>
      </p>
    </div>
  );
}