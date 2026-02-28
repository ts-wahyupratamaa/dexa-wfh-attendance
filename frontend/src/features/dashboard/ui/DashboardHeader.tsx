import { PanelLeft } from 'lucide-react';

type Props = {
  onToggleSidebar: () => void;
};

export function DashboardHeader({ onToggleSidebar }: Props) {
  return (
    <header className='flex h-14 items-center justify-between border-b border-white/10 px-5 lg:px-8'>
      <div className='flex items-center gap-3'>
        <button
          type='button'
          className='inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-white/70 hover:bg-white/5'
          aria-label='Tampilkan atau sembunyikan sidebar'
          onClick={onToggleSidebar}
        >
          <PanelLeft className='h-4 w-4' />
        </button>
        <h1 className='text-sm font-semibold'>Dashboard</h1>
      </div>
      <div className='flex items-center gap-3'>
        <a
          href='https://www.linkedin.com/in/wahyupratamaa/'
          target='_blank'
          rel='noreferrer'
          className='flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5'
          aria-label='Profil LinkedIn'
        >
          <img
            src='https://media.licdn.com/dms/image/v2/D5603AQELEVE5z1VX9g/profile-displayphoto-scale_400_400/B56ZwoOBKHHQAk-/0/1770201290183?e=1773878400&v=beta&t=xSiWzDTx2FObpHfujAr0XHnNO_y0_G6YN_xKG6IoTjc'
            alt='Wahyu Pratama'
            className='h-full w-full rounded-full object-cover'
          />
        </a>
      </div>
    </header>
  );
}
