import { cn } from '@/lib/cn';

type Props = {
  href?: string;
  title?: string;
  src: string;
  className?: string;
};

export function IconTileLink({ href, title, src, className }: Props) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noreferrer'
      title={title}
      className={cn(
        'grid size-20 place-items-center rounded-2xl bg-violet-600/10 p-4 transition hover:-rotate-6 hover:bg-violet-600/15 dark:bg-violet-200 dark:hover:bg-violet-100 sm:size-24',
        className,
      )}
    >
      <img src={src} alt={title} />
    </a>
  );
}
