import { getStatusToneClass, type AttendanceStatusTone } from '@/features/dashboard/model/attendance-status';

type StatusPillProps = {
  label: string;
  tone: AttendanceStatusTone;
  className?: string;
};

export function StatusPill({ label, tone, className }: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md border px-2 py-1 text-[11px] font-semibold ${getStatusToneClass(
        tone,
      )} ${className ?? ''}`}
    >
      {label}
    </span>
  );
}
