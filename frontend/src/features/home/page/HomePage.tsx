import { logos } from '@/features/home/model/home-logos';
import { HomeLayout } from '@/features/home/ui/HomeLayout';
import { HomeHeroPanel } from '@/features/home/ui/HomeHeroPanel';
import { HomeTechGrid } from '@/features/home/ui/HomeTechGrid';
import { SplitContent } from '@/components/ui/layout/SplitContent';

const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'Noted, Pak';

export function HomePage() {
  return (
    <HomeLayout>
      <main className='grid h-full place-items-center'>
        <SplitContent
          left={<HomeTechGrid logos={logos} />}
          right={<HomeHeroPanel appName={APP_NAME} />}
        />
      </main>
    </HomeLayout>
  );
}
