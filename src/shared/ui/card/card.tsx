import type { ILayoutProps } from '@/shared/types'

function CardRoot({ children }: ILayoutProps) {
  return (
    <article className='group relative rounded-2xl border border-white/10 bg-white/3 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/6 hover:shadow-[0_10px_40px_-12px_rgba(255,255,255,0.2)]'>
      {children}
    </article>
  )
}

function CardIndex({ children }: ILayoutProps) {
  return (
    <span className='mb-6 block font-mono text-sm text-tb-muted transition-colors group-hover:text-white'>
      {children}
    </span>
  )
}

function CardTitle({ children }: ILayoutProps) {
  return <h3 className='mb-2 text-lg font-semibold text-neutral-100'>{children}</h3>
}

function CardDescription({ children }: ILayoutProps) {
  return <p className='text-sm leading-relaxed text-tb-muted'>{children}</p>
}

const Card = Object.assign(CardRoot, {
  Index: CardIndex,
  Title: CardTitle,
  Description: CardDescription
})

export default Card
