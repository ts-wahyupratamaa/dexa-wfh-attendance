export const CHECK_IN_DEADLINE_HOUR = 7;
export const CHECK_OUT_TARGET_HOUR = 17;

export type AttendanceStatusTone = 'success' | 'warning' | 'muted';

export function getTimeStatus(iso: string | null, type: 'check-in' | 'check-out') {
  if (!iso) return { label: '-', tone: 'muted' as const };

  const date = new Date(iso);
  const minutes = date.getHours() * 60 + date.getMinutes();

  if (type === 'check-in') {
    const deadline = CHECK_IN_DEADLINE_HOUR * 60;
    return minutes <= deadline
      ? { label: 'tepat', tone: 'success' as const }
      : { label: 'telat', tone: 'warning' as const };
  }

  const target = CHECK_OUT_TARGET_HOUR * 60;
  return minutes >= target
    ? { label: 'tepat', tone: 'success' as const }
    : { label: 'cepat', tone: 'warning' as const };
}

export function getStatusToneClass(tone: AttendanceStatusTone) {
  if (tone === 'success')
    return 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200';
  if (tone === 'warning') return 'border-amber-400/30 bg-amber-400/10 text-amber-200';
  return 'border-white/10 bg-white/5 text-white/70';
}
