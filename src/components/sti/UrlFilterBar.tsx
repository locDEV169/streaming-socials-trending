"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterField {
  key: string;
  label: string;
  options: FilterOption[];
}

interface UrlFilterBarProps {
  fields: FilterField[];
  showSearch?: boolean;
  searchPlaceholder?: string;
}

export function UrlFilterBar({
  fields,
  showSearch = false,
  searchPlaceholder = "Search topic, hashtag, sound...",
}: UrlFilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("offset");
    startTransition(() => {
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
    });
  }

  return (
    <div
      className="flex flex-wrap items-end gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-xs"
      aria-busy={isPending}
    >
      {showSearch && (
        <div className="min-w-[220px] flex-1">
          <label
            htmlFor="sti-search-input"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Keyword
          </label>
          <input
            id="sti-search-input"
            type="search"
            defaultValue={searchParams.get("q") ?? ""}
            placeholder={searchPlaceholder}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                updateParam("q", e.currentTarget.value.trim());
              }
            }}
            className="w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>
      )}

      {fields.map((field) => (
        <div key={field.key} className="min-w-[150px]">
          <label
            htmlFor={`filter-${field.key}`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            {field.label}
          </label>
          <select
            id={`filter-${field.key}`}
            value={searchParams.get(field.key) ?? ""}
            onChange={(e) => updateParam(field.key, e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
          >
            <option value="">All</option>
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      ))}

      {isPending && (
        <span className="pb-1.5 text-xs text-slate-500">Updating...</span>
      )}
    </div>
  );
}
