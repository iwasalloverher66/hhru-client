import { Aurora, Grid, Line } from '@/shared/ui/effects'
import { Section } from '@shared/ui'
import type { ReactNode } from 'react'

interface IAboutHeroProps {
  actions?: ReactNode
}

export default function AboutHero({ actions }: IAboutHeroProps) {
  return (
    <div className='relative isolate overflow-hidden border-b border-white/5'>
      <Aurora />
      <Grid />
      <Section>
        <Section.Header>
          <Section.Eyebrow>О сервисе</Section.Eyebrow>
          <Section.Title as='h1'>Поиск работы на hh.ru без лишнего шума</Section.Title>
          <Section.Description>
            hh client — быстрый и минималистичный клиент для просмотра вакансий и управления
            откликами.
          </Section.Description>
        </Section.Header>
        {actions && <div className='flex flex-wrap gap-3'>{actions}</div>}
      </Section>
      <Line />
    </div>
  )
}
