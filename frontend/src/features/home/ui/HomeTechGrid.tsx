import type { HomeLogo } from '@/features/home/model/home-logos';
import { IconTileLink } from '@/components/ui/molecules/IconTileLink';

type Props = {
  logos: HomeLogo[];
};

const columnClasses: Record<HomeLogo['column'], string> = {
  1: 'xl:col-start-1',
  2: 'xl:col-start-2',
  3: 'xl:col-start-3',
  4: 'xl:col-start-4',
  5: 'xl:col-start-5',
};

const rowClasses: Record<HomeLogo['row'], string> = {
  1: 'xl:row-start-1',
  2: 'xl:row-start-2',
  3: 'xl:row-start-3',
  4: 'xl:row-start-4',
  5: 'xl:row-start-5',
  6: 'xl:row-start-6',
};

export function HomeTechGrid({ logos }: Props) {
  return (
    <ul className='mt-16 flex max-w-3xl flex-wrap justify-center gap-2 sm:gap-4 xl:mt-0 xl:grid xl:grid-cols-5 xl:grid-rows-6 xl:gap-4'>
      {logos.map((logo, index) => (
        <li
          key={`${index}-${logo.name}`}
          className={`${columnClasses[logo.column]} ${rowClasses[logo.row]} page-enter`}
          style={{ animationDelay: `${index * 0.06 + 0.2}s` }}
        >
          <IconTileLink title={logo.name} src={logo.src} />
        </li>
      ))}
    </ul>
  );
}
