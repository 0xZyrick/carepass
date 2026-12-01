"use client";

import { useState } from "react";
import { Logo } from "@/components/ui/ui";
import { AccountSheet } from "@/components/AccountSheet";
import { ClinicSkeleton } from "@/components/Skeletons";
import { useStore } from "@/lib/store";

/** The clinic app: a single, calm column with the clinic's name and account menu on top. */
export function ClinicShell({ children }: { children: React.ReactNode }) {
  const { loading, myClinic, me } = useStore();
  const [account, setAccount] = useState(false);
  return (
    <div className="min-h-dvh bg-canvas">
      <header className="sticky top-0 z-20 border-b border-line bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
          <Logo />
          <button onClick={() => setAccount(true)} className="flex items-center gap-2 rounded-full border border-line bg-white py-2 pl-4 pr-3 text-[13px] font-semibold text-ink-soft shadow-card transition hover:border-line-strong">
            {myClinic?.name ?? me?.name ?? "Account"}
            <AccountChevron />
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 pb-16 pt-6">{loading ? <ClinicSkeleton /> : children}</main>
      <AccountSheet open={account} onClose={() => setAccount(false)} />
    </div>
  );
}

function AccountChevron() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-ink-mute" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
