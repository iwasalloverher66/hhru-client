import { Link, type LinkProps } from 'react-router-dom';

interface ILinkButtonProps extends LinkProps {
  variant?: 'primary' | 'ghost'
}

export default function LinkButton({
  variant = 'primary',
  children,
  ...props
}: ILinkButtonProps) {
  return (
    <Link
      {...props}
      className={
        variant === 'primary'
          ? 'inline-flex items-center rounded-full border border-transparent bg-white px-6 py-3 text-sm font-semibold text-black no-underline shadow-[0_6px_22px_-6px_rgba(255,255,255,0.5)] transition hover:-translate-y-px hover:bg-neutral-200 hover:shadow-[0_10px_28px_-6px_rgba(255,255,255,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
          : 'inline-flex items-center rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm font-semibold text-neutral-100 no-underline transition hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
      }
    >
      {children}
    </Link>
  )
}
