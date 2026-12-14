import type { ILayoutProps } from '@/shared/types'

function SectionRoot({ children }: ILayoutProps) {
  return (
    <section className='relative mx-auto w-full max-w-5xl px-5 py-16 sm:px-7 sm:py-24'>
      {children}
    </section>
  )
}

function SectionHeader({ children }: ILayoutProps) {
  return <header className='mb-10'>{children}</header>
}

function SectionEyebrow({ children }: ILayoutProps) {
  return (
    <p className='mb-4 text-xs font-medium tracking-[0.2em] text-tb-muted uppercase'>{children}</p>
  )
}

interface ISectionTitleProps extends ILayoutProps {
  as?: 'h1' | 'h2'
}

function SectionTitle({ as: Tag = 'h2', children }: ISectionTitleProps) {
  return (
    <Tag
      className={
        Tag === 'h1'
          ? 'text-4xl font-semibold tracking-tight text-neutral-100 sm:text-6xl'
          : 'text-3xl font-semibold tracking-tight text-neutral-100 sm:text-4xl'
      }
    >
      {children}
    </Tag>
  )
}

function SectionDescription({ children }: ILayoutProps) {
  return (
    <p className='mt-4 max-w-2xl text-base leading-relaxed text-tb-muted sm:text-lg'>{children}</p>
  )
}

const Section = Object.assign(SectionRoot, {
  Header: SectionHeader,
  Eyebrow: SectionEyebrow,
  Title: SectionTitle,
  Description: SectionDescription
})

export default Section
