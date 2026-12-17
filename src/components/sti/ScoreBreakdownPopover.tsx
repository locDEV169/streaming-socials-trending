"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { formatScore } from "@/lib/formatters";

interface BreakdownItem {
  label: string;
  value: number | null | undefined;
}

interface ScoreBreakdownPopoverProps {
  title: string;
  score: number | null | undefined;
  items: BreakdownItem[];
  emptyNote?: string;
}

export function ScoreBreakdownPopover({
  title,
  score,
  items,
  emptyNote = "N/A - Chưa đủ lịch sử",
}: ScoreBreakdownPopoverProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        aria-expanded={open}
        className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-sm font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <span>{formatScore(score)}</span>
        <Info className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={title}
          className="absolute right-0 z-30 mt-1.5 w-56 rounded-lg border border-slate-200 bg-white p-3 text-xs shadow-lg"
        >
          <p className="mb-2 font-semibold text-slate-900">{title}</p>
          {score === null || score === undefined ? (
            <p className="text-slate-500">{emptyNote}</p>
          ) : (
            <dl className="space-y-1">
              {items.map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <dt className="text-slate-600">{item.label}</dt>
                  <dd className="font-mono font-medium text-slate-900">
                    {formatScore(item.value)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}
    </div>
  );
}
