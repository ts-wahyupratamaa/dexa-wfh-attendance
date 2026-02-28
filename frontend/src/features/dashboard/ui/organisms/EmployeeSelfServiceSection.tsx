import { AttendanceStatusPair } from '@/features/dashboard/ui/molecules/AttendanceStatusPair';
import type { Attendance } from '@/entities/workforce/model/workforce.schema';

type EmployeeSelfServiceSectionProps = {
  latestAttendance: Attendance | null;
  checkInNote: string;
  checkOutNote: string;
  loadingMyAttendances: boolean;
  myAttendances: Attendance[];
  busyAction: string | null;
  onCheckInNoteChange: (value: string) => void;
  onCheckOutNoteChange: (value: string) => void;
  onCheckInPhotoChange: (file: File | null) => void;
  onCheckOutPhotoChange: (file: File | null) => void;
  onCheckInSubmit: () => void;
  onCheckOutSubmit: () => void;
};

export function EmployeeSelfServiceSection({
  latestAttendance,
  checkInNote,
  checkOutNote,
  loadingMyAttendances,
  myAttendances,
  busyAction,
  onCheckInNoteChange,
  onCheckOutNoteChange,
  onCheckInPhotoChange,
  onCheckOutPhotoChange,
  onCheckInSubmit,
  onCheckOutSubmit,
}: EmployeeSelfServiceSectionProps) {
  return (
    <div className='grid gap-5'>
      <section
        id='section-employees'
        className='rounded-lg border border-white/10 bg-black/35 p-4'
      >
        <h2 className='text-base font-semibold text-white'>Absensi Hari Ini</h2>
        <p className='mt-1 text-xs text-white/60'>
          Check-in:{' '}
          {latestAttendance?.checkInAt
            ? new Date(latestAttendance.checkInAt).toLocaleString()
            : '-'}
        </p>
        <p className='text-xs text-white/60'>
          Check-out:{' '}
          {latestAttendance?.checkOutAt
            ? new Date(latestAttendance.checkOutAt).toLocaleString()
            : '-'}
        </p>
      </section>

      <section
        id='section-monitoring'
        className='rounded-lg border border-white/10 bg-black/35 p-4'
      >
        <h3 className='text-sm font-semibold text-white'>Check-in</h3>
        <div className='mt-3 grid gap-3'>
          <input
            type='file'
            accept='image/png,image/jpeg,image/jpg,image/webp'
            className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white'
            onChange={(event) => onCheckInPhotoChange(event.target.files?.[0] ?? null)}
          />
          <textarea
            value={checkInNote}
            onChange={(event) => onCheckInNoteChange(event.target.value)}
            rows={3}
            placeholder='Catatan check-in (opsional)'
            className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
          />
          <button
            type='button'
            className='rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 disabled:opacity-60'
            disabled={busyAction === 'check-in'}
            onClick={onCheckInSubmit}
          >
            {busyAction === 'check-in' ? 'Menyimpan...' : 'Submit Check-in'}
          </button>
        </div>
      </section>

      <section className='rounded-lg border border-white/10 bg-black/35 p-4'>
        <h3 className='text-sm font-semibold text-white'>Check-out</h3>
        <div className='mt-3 grid gap-3'>
          <input
            type='file'
            accept='image/png,image/jpeg,image/jpg,image/webp'
            className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white'
            onChange={(event) => onCheckOutPhotoChange(event.target.files?.[0] ?? null)}
          />
          <textarea
            value={checkOutNote}
            onChange={(event) => onCheckOutNoteChange(event.target.value)}
            rows={3}
            placeholder='Catatan check-out (opsional)'
            className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
          />
          <button
            type='button'
            className='rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 disabled:opacity-60'
            disabled={busyAction === 'check-out'}
            onClick={onCheckOutSubmit}
          >
            {busyAction === 'check-out' ? 'Menyimpan...' : 'Submit Check-out'}
          </button>
        </div>
      </section>

      <section className='rounded-lg border border-white/10 bg-black/35 p-4'>
        <h3 className='text-sm font-semibold text-white'>Riwayat Absensi Saya</h3>
        {loadingMyAttendances ? (
          <p className='mt-3 text-sm text-white/60'>Memuat riwayat...</p>
        ) : myAttendances.length === 0 ? (
          <p className='mt-3 text-sm text-white/60'>Belum ada data absensi.</p>
        ) : (
          <div className='mt-3 overflow-x-auto'>
            <table className='min-w-full text-left text-xs text-white/90'>
              <thead className='text-white/60'>
                <tr>
                  <th className='px-3 py-2'>Tanggal</th>
                  <th className='px-3 py-2'>Check-in</th>
                  <th className='px-3 py-2'>Check-out</th>
                  <th className='px-3 py-2'>Status</th>
                  <th className='px-3 py-2'>Catatan</th>
                </tr>
              </thead>
              <tbody>
                {myAttendances.map((item) => (
                  <tr key={item.id} className='border-t border-white/10'>
                    <td className='px-3 py-2'>{new Date(item.date).toLocaleDateString()}</td>
                    <td className='px-3 py-2'>
                      {item.checkInAt ? new Date(item.checkInAt).toLocaleTimeString() : '-'}
                    </td>
                    <td className='px-3 py-2'>
                      {item.checkOutAt
                        ? new Date(item.checkOutAt).toLocaleTimeString()
                        : '-'}
                    </td>
                    <td className='px-3 py-2'>
                      <AttendanceStatusPair
                        checkInAt={item.checkInAt}
                        checkOutAt={item.checkOutAt}
                        variant='chips'
                      />
                    </td>
                    <td className='px-3 py-2'>
                      {item.checkInNote || item.checkOutNote || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
