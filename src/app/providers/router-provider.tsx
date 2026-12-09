import type { ReactNode } from 'react'
import { BrowserRouter } from 'react-router-dom'

export default function Router(children: ReactNode) {
  return <BrowserRouter>{children}</BrowserRouter>
}
