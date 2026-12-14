import { Card, Section } from '@shared/ui';
import { ABOUT_HIGHLIGHTS } from '../data/highlights.data';

export default function AboutHighlights() {
  return (
    <Section>
      <Section.Header>
        <Section.Eyebrow>Возможности</Section.Eyebrow>
        <Section.Title>Всё необходимое для поиска</Section.Title>
      </Section.Header>
      <div className='grid gap-4 sm:grid-cols-2'>
        {ABOUT_HIGHLIGHTS.map(({ index, title, description }) => (
          <Card key={index}>
            <Card.Index>{index}</Card.Index>
            <Card.Title>{title}</Card.Title>
            <Card.Description>{description}</Card.Description>
          </Card>
        ))}
      </div>
    </Section>
  )
}
