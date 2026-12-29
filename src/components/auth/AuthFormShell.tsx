"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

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
    <Card className="w-full max-w-md p-5 sm:p-8">
      <div className="mb-6 space-y-2">
        <p className="text-[11px] font-medium tracking-[0.14em] text-neutral-500 uppercase">
          EPL Prediction Game
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="text-sm text-neutral-500">{subtitle}</p>
      </div>

      {children}

      <p className="mt-6 text-center text-sm text-neutral-600">
        {footerText}{" "}
        <Link href={footerHref} className="font-semibold text-ink underline-offset-2 hover:underline">
          {footerLinkLabel}
        </Link>
      </p>
    </Card>
  );
}
