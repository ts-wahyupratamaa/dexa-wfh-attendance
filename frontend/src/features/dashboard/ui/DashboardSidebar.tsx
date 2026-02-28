import { LayoutGrid, LogOut, Users, ClipboardList } from 'lucide-react';
import { Logo } from '@/features/home/icon/logo';

type Props = {
  isMini: boolean;
  busyAction: string | null;
  onLogout: () => Promise<void>;
  onNavigate: (target: 'dashboard' | 'employees' | 'monitoring') => void;
  active: 'dashboard' | 'employees' | 'monitoring';
  role: 'HR_ADMIN' | 'EMPLOYEE' | undefined;
};

export function DashboardSidebar({
  isMini,
  busyAction,
  onLogout,
  onNavigate,
  active,
  role,
}: Props) {
  return (
    <aside
      className={`hidden h-screen flex-col border-r border-white/10 bg-black py-5 transition-[width] duration-200 lg:flex ${
        isMini ? 'w-20 px-3' : 'w-72 px-4'
      }`}
    >
      <div
        className={`flex items-center ${isMini ? 'justify-center' : 'gap-3 px-2'}`}
      >
        <Logo className='h-6 w-6' />
        {!isMini ? (
          <span className='text-sm font-semibold'>WFH Attendance</span>
        ) : null}
      </div>

      <nav className={`mt-8 flex-1 text-sm ${isMini ? 'px-1' : 'px-2'}`}>
        <button
          type='button'
          className={`flex w-full items-center rounded-md text-sm font-semibold text-white ${
            active === 'dashboard'
              ? 'bg-white/10'
              : 'border border-white/10 hover:bg-white/5'
          } ${isMini ? 'justify-center px-2 py-2' : 'gap-3 px-3 py-2'}`}
          onClick={() => onNavigate('dashboard')}
        >
          <LayoutGrid className='h-4 w-4' />
          {!isMini ? 'Dashboard' : null}
        </button>
        {role === 'HR_ADMIN' ? (
          <div className='mt-3 flex flex-col gap-2'>
            <button
              type='button'
              className={`flex w-full items-center rounded-md text-sm font-medium text-white/80 ${
                active === 'employees'
                  ? 'bg-white/10 text-white'
                  : 'border border-white/10 hover:bg-white/5'
              } ${isMini ? 'justify-center px-2 py-2' : 'gap-3 px-3 py-2'}`}
              onClick={() => onNavigate('employees')}
            >
              <Users className='h-4 w-4' />
              {!isMini ? 'Data Karyawan' : null}
            </button>
            <button
              type='button'
              className={`flex w-full items-center rounded-md text-sm font-medium text-white/80 ${
                active === 'monitoring'
                  ? 'bg-white/10 text-white'
                  : 'border border-white/10 hover:bg-white/5'
              } ${isMini ? 'justify-center px-2 py-2' : 'gap-3 px-3 py-2'}`}
              onClick={() => onNavigate('monitoring')}
            >
              <ClipboardList className='h-4 w-4' />
              {!isMini ? 'Monitoring Absensi' : null}
            </button>
          </div>
        ) : null}
      </nav>

      <button
        type='button'
        className={`mt-auto flex items-center rounded-md border border-white/10 text-sm font-medium text-white/80 hover:bg-white/5 ${
          isMini ? 'justify-center px-2 py-2' : 'gap-3 px-3 py-2'
        }`}
        onClick={onLogout}
        disabled={busyAction === 'logout'}
      >
        <LogOut className='h-4 w-4' />
        {!isMini ? 'Keluar' : null}
      </button>
    </aside>
  );
}
