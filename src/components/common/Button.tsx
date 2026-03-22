import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type SharedProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
};

type AnchorProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

type NativeButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type Props = AnchorProps | NativeButtonProps;

export function Button(props: Props) {
  const { children, variant = 'primary', className } = props;
  const classes = cn('button', `button--${variant}`, className);

  if (props.as === 'a') {
    const { as: _as, ...anchorProps } = props;
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    );
  }

  const { as: _as, type = 'button', ...buttonProps } = props;
  return (
    <button {...buttonProps} className={classes} type={type}>
      {children}
    </button>
  );
}
