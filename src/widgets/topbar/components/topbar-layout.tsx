import type { ILayoutProps } from '@/shared/types'

function TopbarLayoutRoot({ children }: ILayoutProps) {
  return (
    <header className='sticky top-0 z-50 isolate overflow-hidden border-b border-white/5 bg-tb-bg text-left text-neutral-100'>
      {children}
    </header>
  )
}

function TopbarLayoutContent({ children }: ILayoutProps) {
  return (
    <div className='flex h-15 items-center gap-3 px-3.5 sm:h-17 sm:gap-8 sm:px-7'>{children}</div>
  )
}

const TopbarLayout = Object.assign(TopbarLayoutRoot, {
  Content: TopbarLayoutContent
})

export default TopbarLayout
