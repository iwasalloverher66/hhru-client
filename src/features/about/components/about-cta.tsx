import { Section } from '@shared/ui';
import type { ReactNode } from 'react';

interface IAboutCtaProps {
  action?: ReactNode
}

export default function AboutCta({ action }: IAboutCtaProps) {
  return (
    <div className='border-t border-white/5'>
      <Section>
        <Section.Header>
          <Section.Title>Готовы начать?</Section.Title>
          <Section.Description>Найдите вакансию, которая вам подходит, уже сегодня.</Section.Description>
        </Section.Header>
        {action}
      </Section>
    </div>
  )
}
