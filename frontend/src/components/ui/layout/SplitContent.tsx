import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Props = {
  left: ReactNode;
  right: ReactNode;
  className?: string;
};

export function SplitContent({ left, right, className }: Props) {
  return (
    <div className={cn('grid place-items-center px-4 py-16 xl:grid-cols-2 xl:gap-24', className)}>
      {left}
      {right}
    </div>
  );
}
