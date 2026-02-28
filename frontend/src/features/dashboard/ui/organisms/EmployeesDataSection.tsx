import type { Employee } from '@/entities/workforce/model/workforce.schema';

type EmployeesDataSectionProps = {
  loadingEmployees: boolean;
  employees: Employee[];
  busyAction: string | null;
  onToggleStatus: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
};

export function EmployeesDataSection({
  loadingEmployees,
  employees,
  busyAction,
  onToggleStatus,
  onDelete,
}: EmployeesDataSectionProps) {
  return (
    <section className='rounded-lg border border-white/10 bg-black/35 p-4'>
      <h2 className='text-base font-semibold text-white'>Data Karyawan</h2>

      {loadingEmployees ? (
        <p className='mt-4 text-sm text-white/60'>Memuat data karyawan...</p>
      ) : employees.length === 0 ? (
        <p className='mt-4 text-sm text-white/60'>Belum ada data karyawan.</p>
      ) : (
        <div className='mt-4 overflow-x-auto'>
          <table className='min-w-full text-left text-xs text-white/90'>
            <thead className='text-white/60'>
              <tr>
                <th className='px-3 py-2'>Nama</th>
                <th className='px-3 py-2'>Email</th>
                <th className='px-3 py-2'>Departemen</th>
                <th className='px-3 py-2'>Status</th>
                <th className='px-3 py-2'>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id} className='border-t border-white/10'>
                  <td className='px-3 py-2'>{employee.name}</td>
                  <td className='px-3 py-2'>{employee.email || '-'}</td>
                  <td className='px-3 py-2'>{employee.department || '-'}</td>
                  <td className='px-3 py-2'>{employee.status}</td>
                  <td className='px-3 py-2'>
                    <div className='flex gap-2'>
                      <button
                        type='button'
                        className='rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-semibold text-white transition hover:bg-white/10 disabled:opacity-60'
                        disabled={busyAction === `status-${employee.id}`}
                        onClick={() => onToggleStatus(employee)}
                      >
                        {busyAction === `status-${employee.id}`
                          ? 'Menyimpan...'
                          : employee.status === 'ACTIVE'
                            ? 'Nonaktifkan'
                            : 'Aktifkan'}
                      </button>
                      <button
                        type='button'
                        className='rounded-md border border-rose-400/30 bg-rose-400/10 px-2 py-1 text-[11px] font-semibold text-rose-200 transition hover:bg-rose-400/20 disabled:opacity-60'
                        disabled={busyAction === `delete-${employee.id}`}
                        onClick={() => onDelete(employee)}
                      >
                        {busyAction === `delete-${employee.id}` ? 'Menghapus...' : 'Hapus'}
                      </button>
                    </div>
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
