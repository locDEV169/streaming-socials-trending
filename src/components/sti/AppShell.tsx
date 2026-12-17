import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SidebarNav } from "./SidebarNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 lg:flex">
      <aside className="border-b border-slate-200 bg-white lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
        <div className="flex h-14 items-center gap-2 border-b border-slate-200 px-4">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-pink-500 via-purple-500 to-cyan-500 text-white shadow-xs">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <Link href="/" className="text-sm font-bold tracking-tight text-slate-900">
            STI Intelligence
          </Link>
        </div>
        <SidebarNav />
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-6">{children}</div>
      </main>
    </div>
  );
}
