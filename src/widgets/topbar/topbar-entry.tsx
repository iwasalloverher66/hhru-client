import { Aurora, Grid, Line } from '@/shared/ui/effects'
import TopbarLayout from './components/topbar-layout'
import TopbarLogo from './components/topbar-logo'
import TopbarNav from './components/topbar-nav'

export default function TopBar() {
  return (
    <TopbarLayout>
      <Aurora />
      <Grid />
      <TopbarLayout.Content>
        <TopbarLogo />
        <TopbarNav />
      </TopbarLayout.Content>
      <Line />
    </TopbarLayout>
  )
}
