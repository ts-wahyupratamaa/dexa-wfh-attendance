import type { ImgHTMLAttributes } from 'react';
import notionLogo from '@/assets/notion.svg';

type LogoProps = ImgHTMLAttributes<HTMLImageElement>;

export function Logo({ className, ...props }: LogoProps) {
  return (
    <img
      src={notionLogo}
      alt='Notion Logo'
      className={`h-10 w-10 ${className ?? ''}`}
      {...props}
    />
  );
}
