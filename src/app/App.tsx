import { BrowserRouter as Router } from 'react-router-dom'
import QueryProvider from './providers/query-provider'
import AppRouter from './router/app-router'

export default function App() {
  return (
    <Router>
      <QueryProvider>
        <AppRouter />
      </QueryProvider>
    </Router>
  )
}
