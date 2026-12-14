import { PagesConfig } from '@/config'
import { LinkButton, PageLayout } from '@shared/ui'
import AboutCta from './components/about-cta'
import AboutHero from './components/about-hero'
import AboutHighlights from './components/about-highlights'
import AboutSteps from './components/about-steps'

export default function AboutFeature() {
  return (
    <PageLayout
      hero={
        <AboutHero actions={<LinkButton to={PagesConfig.HOME}>Смотреть вакансии</LinkButton>} />
      }
      footer={<AboutCta action={<LinkButton to={PagesConfig.HOME}>Начать поиск</LinkButton>} />}
    >
      <AboutHighlights />
      <AboutSteps />
    </PageLayout>
  )
}
