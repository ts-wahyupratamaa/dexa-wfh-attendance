import docker from '@/assets/docker.svg';
import fakerJS from '@/assets/faker.svg';
import github from '@/assets/github.svg';
import playwright from '@/assets/playwright.svg';
import radixUI from '@/assets/radix.svg';
import react from '@/assets/react.svg';
import shadcnUI from '@/assets/shadcn-ui.svg';
import tailwind from '@/assets/tailwind.svg';
import testingLibrary from '@/assets/testing-library.png';
import typescript from '@/assets/typescript.svg';
import vitest from '@/assets/vitest.svg';
import zod from '@/assets/zod.svg';

export type HomeLogo = {
  src: string;
  name: string;
  href: string;
  column: 1 | 2 | 3 | 4 | 5;
  row: 1 | 2 | 3 | 4 | 5 | 6;
};

export const logos: HomeLogo[] = [
  {
    src: react,
    name: 'React',
    href: 'https://react.dev',
    column: 1,
    row: 1,
  },
  {
    src: zod,
    name: 'Zod',
    href: 'https://zod.dev/',
    column: 1,
    row: 2,
  },
  {
    src: github,
    name: 'GitHub',
    href: 'https://github.com',
    column: 1,
    row: 3,
  },
  {
    src: tailwind,
    name: 'Tailwind CSS',
    href: 'https://tailwindcss.com',
    column: 2,
    row: 2,
  },
  {
    src: radixUI,
    name: 'Radix UI',
    href: 'https://www.radix-ui.com/',
    column: 2,
    row: 3,
  },
  {
    src: shadcnUI,
    name: 'shadcn/ui',
    href: 'https://ui.shadcn.com/',
    column: 2,
    row: 4,
  },
  {
    src: playwright,
    name: 'Playwright',
    href: 'https://playwright.dev/',
    column: 3,
    row: 3,
  },
  {
    src: fakerJS,
    name: 'Faker.js',
    href: 'https://fakerjs.dev/',
    column: 3,
    row: 5,
  },
  {
    src: vitest,
    name: 'Vitest',
    href: 'https://vitest.dev',
    column: 4,
    row: 1,
  },
  {
    src: testingLibrary,
    name: 'Testing Library',
    href: 'https://testing-library.com',
    column: 4,
    row: 2,
  },
  {
    src: docker,
    name: 'Docker',
    href: 'https://www.docker.com',
    column: 4,
    row: 3,
  },
  {
    src: typescript,
    name: 'TypeScript',
    href: 'https://typescriptlang.org',
    column: 5,
    row: 4,
  },
];
