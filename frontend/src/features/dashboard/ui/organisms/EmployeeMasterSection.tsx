import { useForm } from 'react-hook-form';
import {
  NEW_EMPLOYEE_FORM_DEFAULTS,
} from '@/features/dashboard/model/dashboard.constants';
import type { NewEmployeeForm } from '@/features/dashboard/types';

type EmployeeMasterSectionProps = {
  departmentOptions: string[];
  busyAction: string | null;
  onSubmit: (formData: NewEmployeeForm) => Promise<boolean>;
};

export function EmployeeMasterSection({
  departmentOptions,
  busyAction,
  onSubmit,
}: EmployeeMasterSectionProps) {
  const { register, handleSubmit, reset } = useForm<NewEmployeeForm>({
    defaultValues: NEW_EMPLOYEE_FORM_DEFAULTS,
  });

  const handleValidSubmit = async (formData: NewEmployeeForm) => {
    const success = await onSubmit(formData);
    if (success) {
      reset(NEW_EMPLOYEE_FORM_DEFAULTS);
    }
  };

  return (
    <section className='rounded-lg border border-white/10 bg-black/35 p-4'>
      <h2 className='text-base font-semibold text-white'>Master Karyawan</h2>
      <form
        className='mt-3 grid gap-3 md:grid-cols-2'
        onSubmit={handleSubmit(handleValidSubmit)}
      >
        <input
          type='text'
          {...register('name')}
          placeholder='Nama lengkap'
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        />
        <input
          type='text'
          {...register('employeeCode')}
          placeholder='Kode karyawan'
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        />
        <input
          type='email'
          {...register('email')}
          placeholder='Email akun (opsional)'
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        />
        <input
          type='password'
          {...register('password')}
          placeholder='Password akun (wajib, min. 8 karakter)'
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        />
        <select
          {...register('department')}
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        >
          <option value=''>Pilih departemen</option>
          {departmentOptions.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>
        <input
          type='text'
          {...register('position')}
          placeholder='Posisi'
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        />
        <select
          {...register('status')}
          className='rounded-md border border-white/15 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-white/30'
        >
          <option value='ACTIVE'>ACTIVE</option>
          <option value='INACTIVE'>INACTIVE</option>
        </select>
        <button
          type='submit'
          className='rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 disabled:opacity-60'
          disabled={busyAction === 'create-employee'}
        >
          {busyAction === 'create-employee' ? 'Menyimpan...' : 'Tambah Karyawan'}
        </button>
      </form>
    </section>
  );
}
