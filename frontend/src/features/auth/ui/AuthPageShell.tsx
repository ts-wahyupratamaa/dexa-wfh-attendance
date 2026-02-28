import { z } from 'zod';
import { AuthForm, type AuthFormValues } from '@/features/auth/ui/AuthForm';

type Props = {
  title: string;
  subtitle: string;
  schema: z.ZodSchema<AuthFormValues>;
  submitLabel: string;
  pendingLabel: string;
  submitError: string | null;
  onSubmit: (values: AuthFormValues) => Promise<void>;
};

export function AuthPageShell({
  title,
  subtitle,
  schema,
  submitLabel,
  pendingLabel,
  submitError,
  onSubmit,
}: Props) {
  return (
    <div className='min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-6 py-12 relative overflow-hidden'>
      <div className='pointer-events-none absolute inset-0'>
        <div className='absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]' />
        <div className='absolute -right-32 top-24 h-80 w-80 rounded-full bg-cyan-400/10 blur-[120px]' />
        <div className='absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-700/20 blur-[160px]' />
      </div>

      <div className='absolute right-6 top-6 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300 shadow-lg shadow-black/40 backdrop-blur'>
        Bahasa Indonesia
      </div>

      <div className='relative w-full max-w-md rounded-2xl border border-slate-800/80 bg-slate-950/70 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur'>
        <h1 className='text-2xl font-semibold tracking-tight'>{title}</h1>
        <p className='mt-1 text-sm text-slate-400'>{subtitle}</p>
        <AuthForm
          schema={schema}
          submitLabel={submitLabel}
          pendingLabel={pendingLabel}
          submitError={submitError}
          onSubmit={onSubmit}
        />
      </div>
    </div>
  );
}
