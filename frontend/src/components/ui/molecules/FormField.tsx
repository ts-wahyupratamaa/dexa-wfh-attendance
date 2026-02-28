import type { ReactNode } from 'react';

type Props = {
  label: string;
  error?: string;
  children: ReactNode;
};

export function FormField({ label, error, children }: Props) {
  return (
    <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
      {label}
      {children}
      {error ? <span className="text-[11px] normal-case text-rose-400">{error}</span> : null}
    </label>
  );
}
