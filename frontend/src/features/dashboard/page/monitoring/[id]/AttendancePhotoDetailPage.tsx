import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { type Attendance } from '@/entities/workforce/model/workforce.schema';
import { useAuth } from '@/features/auth';
import { dashboardApi } from '@/features/dashboard/api/dashboard.api';
import { extractDashboardErrorMessage } from '@/features/dashboard/lib/dashboard-utils';
import { dashboardAttendanceEnvelopeSchema } from '@/features/dashboard/model/dashboard.schemas';

const resolvePhotoUrl = (photoUrl: string | null) => {
  if (!photoUrl) return null;
  if (/^https?:\/\//i.test(photoUrl)) return photoUrl;

  const apiBase = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');
  if (!apiBase) return photoUrl;
  return `${apiBase}${photoUrl.startsWith('/') ? photoUrl : `/${photoUrl}`}`;
};

export function AttendancePhotoDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const [attendance, setAttendance] = useState<Attendance | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    if (user?.role !== 'HR_ADMIN') return;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await dashboardApi.getAttendanceById(id);
        const envelope = dashboardAttendanceEnvelopeSchema.safeParse(res.data);
        if (!envelope.success) {
          throw new Error('Format response detail absensi tidak valid.');
        }
        setAttendance(envelope.data.data);
      } catch (e) {
        setError(
          extractDashboardErrorMessage(e, 'Gagal memuat detail foto absensi.'),
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, user?.role]);

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'HR_ADMIN') {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate, user]);

  const checkInPhoto = useMemo(
    () => resolvePhotoUrl(attendance?.checkInPhotoUrl ?? null),
    [attendance?.checkInPhotoUrl],
  );
  const checkOutPhoto = useMemo(
    () => resolvePhotoUrl(attendance?.checkOutPhotoUrl ?? null),
    [attendance?.checkOutPhotoUrl],
  );

  return (
    <div className='min-h-screen bg-black px-6 py-6 text-white lg:px-10'>
      <div className='mx-auto max-w-6xl'>
        <div className='mb-4 flex items-center justify-between gap-3'>
          <h1 className='text-lg font-semibold'>Detail Foto Absensi</h1>
          <Link
            to='/dashboard'
            className='rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10'
          >
            Kembali ke Dashboard
          </Link>
        </div>

        {error ? (
          <div className='mb-4 rounded-lg border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-200'>
            {error}
          </div>
        ) : null}

        {loading ? (
          <p className='text-sm text-white/60'>Memuat detail foto...</p>
        ) : attendance ? (
          <div className='grid gap-4 lg:grid-cols-2'>
            <section className='rounded-lg border border-white/10 bg-black/35 p-4'>
              <h2 className='text-sm font-semibold text-white'>Foto Check-in</h2>
              <p className='mt-1 text-xs text-white/60'>
                {attendance.employee?.fullName ?? '-'} |{' '}
                {new Date(attendance.date).toLocaleDateString()}
              </p>
              {checkInPhoto ? (
                <img
                  src={checkInPhoto}
                  alt='Foto check-in'
                  className='mt-3 max-h-[460px] w-full rounded-md border border-white/10 object-contain'
                />
              ) : (
                <div className='mt-3 rounded-md border border-white/10 bg-white/5 p-3 text-xs text-white/60'>
                  Foto check-in belum tersedia.
                </div>
              )}
            </section>

            <section className='rounded-lg border border-white/10 bg-black/35 p-4'>
              <h2 className='text-sm font-semibold text-white'>Foto Check-out</h2>
              <p className='mt-1 text-xs text-white/60'>
                {attendance.employee?.fullName ?? '-'} |{' '}
                {new Date(attendance.date).toLocaleDateString()}
              </p>
              {checkOutPhoto ? (
                <img
                  src={checkOutPhoto}
                  alt='Foto check-out'
                  className='mt-3 max-h-[460px] w-full rounded-md border border-white/10 object-contain'
                />
              ) : (
                <div className='mt-3 rounded-md border border-white/10 bg-white/5 p-3 text-xs text-white/60'>
                  Foto check-out belum tersedia.
                </div>
              )}
            </section>
          </div>
        ) : (
          <p className='text-sm text-white/60'>Data absensi tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
}
