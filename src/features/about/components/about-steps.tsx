import { Section } from '@shared/ui';
import { ABOUT_STEPS } from '../data/steps.data';

export default function AboutSteps() {
  return (
    <Section>
      <Section.Header>
        <Section.Eyebrow>Как это работает</Section.Eyebrow>
        <Section.Title>Три шага до оффера</Section.Title>
      </Section.Header>
      <ol className='m-0 list-none divide-y divide-white/10 border-y border-white/10 p-0'>
        {ABOUT_STEPS.map(({ title, description }, i) => (
          <li key={title} className='flex items-baseline gap-6 py-6 sm:gap-10'>
            <span className='font-mono text-4xl font-semibold text-white/20 sm:text-5xl'>
              {i + 1}
            </span>
            <div>
              <h3 className='mb-1 text-lg font-semibold text-neutral-100'>{title}</h3>
              <p className='text-sm text-tb-muted'>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
