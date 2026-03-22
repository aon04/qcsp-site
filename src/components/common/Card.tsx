import type { PropsWithChildren } from 'react';
import { cn } from '@/lib/cn';

type CardProps = PropsWithChildren<{
  className?: string;
}>;

export function Card({ children, className }: CardProps) {
  return <article className={cn('surface-card', className)}>{children}</article>;
}
