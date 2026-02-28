import { Link } from 'react-router-dom';

import { Logo } from '@/features/home/icon/logo';

export function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='flex min-h-screen flex-col bg-black text-white'>
      <header className='w-full px-5 py-6 sm:px-8 xl:px-12'>
        <nav className='flex items-center justify-between'>
          <div>
            <Logo className='size-10' />
          </div>
          <Link
            to='/login'
            className='inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-white transition hover:bg-white/10'
          >
            Masuk
          </Link>
        </nav>
      </header>

      <div className='flex-1'>{children}</div>
    </div>
  );
}
