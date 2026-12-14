import { NAV_ITEMS } from '@/widgets/topbar/data/nav-items.data'
import { NavLink } from 'react-router-dom'

export default function TopbarNav() {
  return (
    <nav className='mr-auto flex items-center gap-1'>
      {NAV_ITEMS.map(({ to, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            [
              'relative rounded-full px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-3.5 sm:text-[15px]',
              isActive
                ? "bg-white/8 text-neutral-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] after:absolute after:bottom-[-9px] after:left-1/2 after:h-[3px] after:w-[22px] after:-translate-x-1/2 after:rounded-[3px] after:bg-white after:shadow-[0_0_12px_rgba(255,255,255,0.8)] after:content-['']"
                : 'text-tb-muted hover:bg-white/5 hover:text-neutral-100'
            ].join(' ')
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
