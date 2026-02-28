import { Link } from 'react-router-dom';
import type { Attendance, Employee } from '@/entities/workforce/model/workforce.schema';
import { AttendanceStatusPair } from '@/features/dashboard/ui/molecules/AttendanceStatusPair';

type MonitoringAttendanceSectionProps = {
  loadingMonitor: boolean;
  monitorAttendances: Attendance[];
  employees: Employee[];
  departmentOptions: string[];
  filterFrom: string;
  filterTo: string;
  filterEmployeeId: string;
  filterDepartment: string;
  setFilterFrom: (value: string) => void;
  setFilterTo: (value: string) => void;
  setFilterEmployeeId: (value: string) => void;
  setFilterDepartment: (value: string) => void;
  loadMonitoring: () => void;
};

export function MonitoringAttendanceSection({
  loadingMonitor,
  monitorAttendances,
  employees,
  departmentOptions,
  filterFrom,
  filterTo,
  filterEmployeeId,
  filterDepartment,
  setFilterFrom,
  setFilterTo,
  setFilterEmployeeId,
  setFilterDepartment,
  loadMonitoring,
}: MonitoringAttendanceSectionProps) {
  return (
    <section className='rounded-lg border border-white/10 bg-black/35 p-4'>
      <div className='flex items-center justify-between gap-3'>
        <h2 className='text-base font-semibold text-white'>Monitoring Absensi</h2>
        <button
          type='button'
          className='rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10 disabled:opacity-60'
          disabled={loadingMonitor}
          onClick={loadMonitoring}
        >
          {loadingMonitor ? 'Memuat...' : 'Refresh'}
        </button>
      </div>

      <div className='mt-3 grid gap-3 md:grid-cols-5'>
        <input
          type='date'
          value={filterFrom}
          onChange={(event) => setFilterFrom(event.target.value)}
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        />
        <input
          type='date'
          value={filterTo}
          onChange={(event) => setFilterTo(event.target.value)}
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        />
        <select
          value={filterEmployeeId}
          onChange={(event) => setFilterEmployeeId(event.target.value)}
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        >
          <option value=''>Semua Karyawan</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </select>
        <select
          value={filterDepartment}
          onChange={(event) => setFilterDepartment(event.target.value)}
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        >
          <option value=''>Semua Departemen</option>
          {departmentOptions.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
        <button
          type='button'
          className='rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 disabled:opacity-60'
          disabled={loadingMonitor}
          onClick={loadMonitoring}
        >
          Terapkan Filter
        </button>
      </div>

      {loadingMonitor ? (
        <p className='mt-4 text-sm text-white/60'>Memuat monitoring...</p>
      ) : monitorAttendances.length === 0 ? (
        <p className='mt-4 text-sm text-white/60'>
          Belum ada data absensi untuk filter ini.
        </p>
      ) : (
        <div className='mt-4 overflow-x-auto'>
          <table className='min-w-full text-left text-xs text-white/90'>
            <thead className='text-white/60'>
              <tr>
                <th className='px-3 py-2'>Tanggal</th>
                <th className='px-3 py-2'>Karyawan</th>
                <th className='px-3 py-2'>Check-in</th>
                <th className='px-3 py-2'>Check-out</th>
                <th className='px-3 py-2'>Catatan</th>
                <th className='px-3 py-2'>Status</th>
                <th className='px-3 py-2'>Foto</th>
              </tr>
            </thead>
            <tbody>
              {monitorAttendances.map((item) => (
                <tr key={item.id} className='border-t border-white/10'>
                  <td className='px-3 py-2'>
                    {new Date(item.date).toLocaleDateString()}
                  </td>
                  <td className='px-3 py-2'>{item.employee?.fullName ?? '-'}</td>
                  <td className='px-3 py-2'>
                    {item.checkInAt ? new Date(item.checkInAt).toLocaleTimeString() : '-'}
                  </td>
                  <td className='px-3 py-2'>
                    {item.checkOutAt
                      ? new Date(item.checkOutAt).toLocaleTimeString()
                      : '-'}
                  </td>
                  <td className='px-3 py-2'>
                    {item.checkInNote || item.checkOutNote || '-'}
                  </td>
                  <td className='px-3 py-2'>
                    <AttendanceStatusPair
                      checkInAt={item.checkInAt}
                      checkOutAt={item.checkOutAt}
                    />
                  </td>
                  <td className='px-3 py-2'>
                    <Link
                      to={`/dashboard/monitoring/${item.id}/foto`}
                      className='inline-flex rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-white/10'
                    >
                      Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
