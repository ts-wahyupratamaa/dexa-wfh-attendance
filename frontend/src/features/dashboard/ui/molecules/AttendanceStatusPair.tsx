import { getTimeStatus } from '@/features/dashboard/model/attendance-status';
import { StatusPill } from '@/features/dashboard/ui/atoms/StatusPill';

type AttendanceStatusPairProps = {
  checkInAt: string | null;
  checkOutAt: string | null;
  variant?: 'inline' | 'chips';
};

export function AttendanceStatusPair({
  checkInAt,
  checkOutAt,
  variant = 'inline',
}: AttendanceStatusPairProps) {
  const checkInStatus = getTimeStatus(checkInAt, 'check-in');
  const checkOutStatus = getTimeStatus(checkOutAt, 'check-out');

  if (variant === 'chips') {
    return (
      <div className='flex flex-wrap gap-2'>
        <StatusPill
          label={`In: ${checkInStatus.label}`}
          tone={checkInStatus.tone}
          className='rounded-full px-2 py-0.5'
        />
        <StatusPill
          label={`Out: ${checkOutStatus.label}`}
          tone={checkOutStatus.tone}
          className='rounded-full px-2 py-0.5'
        />
      </div>
    );
  }

  return (
    <div className='flex w-full min-w-[210px] items-center gap-2'>
      <StatusPill
        label={checkInStatus.label}
        tone={checkInStatus.tone}
        className='flex-1'
      />
      <span className='text-white/50'>|</span>
      <StatusPill
        label={checkOutStatus.label}
        tone={checkOutStatus.tone}
        className='flex-1'
      />
    </div>
  );
}
