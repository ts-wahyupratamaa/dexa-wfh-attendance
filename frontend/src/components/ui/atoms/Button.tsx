import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const byVariant: Record<ButtonVariant, string> = {
  primary: 'bg-slate-100 text-slate-950 hover:bg-white',
  secondary: 'border border-slate-700 bg-slate-900 text-slate-100 hover:border-slate-500',
  danger: 'bg-rose-600 text-white hover:bg-rose-500',
};

export function Button({ className, variant = 'primary', ...props }: Props) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold shadow transition disabled:opacity-60',
        byVariant[variant],
        className,
      )}
      {...props}
    />
  );
}
