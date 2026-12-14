import type { ILayoutProps } from '@/shared/types'
import type { ReactNode } from 'react'

interface IPageLayoutProps extends ILayoutProps {
  hero?: ReactNode
  footer?: ReactNode
}

export default function PageLayout({ hero, footer, children }: IPageLayoutProps) {
  return (
    <main className='flex-1 bg-tb-bg text-left text-neutral-100'>
      {hero}
      {children}
      {footer}
    </main>
  )
}
