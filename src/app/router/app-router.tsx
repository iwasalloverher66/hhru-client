import AboutPage from '@pages/about/about-entry'
import { Route, Routes } from 'react-router-dom'
import Layout from '../layout/layout'

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={null} />
        <Route path='about' element={<AboutPage />} />
      </Route>
    </Routes>
  )
}
