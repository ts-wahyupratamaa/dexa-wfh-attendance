import { Logo } from '@/features/home/icon/logo';

type Props = {
  appName: string;
};

export function HomeHeroPanel({ appName }: Props) {
  return (
    <section className='flex max-w-md flex-col items-center text-center xl:order-2 xl:items-start xl:text-left'>
      <Logo />
      <h1
        data-heading
        className='stagger-1 page-enter mt-8 text-4xl font-medium text-white md:text-5xl xl:mt-4 xl:text-6xl'
      >
        {appName}
      </h1>
      <p
        data-paragraph
        className='stagger-2 page-enter mt-6 text-xl/7 text-white/65 xl:mt-8 xl:text-xl/6 xl:leading-10'
      >
        Platform absensi WFH untuk karyawan dan monitoring HRD dalam satu
        dashboard terpusat.
      </p>
    </section>
  );
}
