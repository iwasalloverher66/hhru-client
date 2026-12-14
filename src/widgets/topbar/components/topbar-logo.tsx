import { PagesConfig } from '@/config'
import { Link } from 'react-router-dom'

export default function TopbarLogo() {
  return (
    <Link
      to={PagesConfig.HOME}
      aria-label='hh client'
      className='group inline-flex items-center gap-3 text-lg font-bold tracking-tight text-neutral-100 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
    >
      <span className='grid size-9 place-items-center rounded-[10px] bg-white text-[15px] font-extrabold tracking-tighter text-black shadow-[0_0_24px_rgba(255,255,255,0.3)] transition duration-300 group-hover:-rotate-6 group-hover:scale-105 group-hover:shadow-[0_0_34px_rgba(255,255,255,0.55)]'>
        hh
      </span>
      <span className='max-sm:hidden'>
        client<span className='font-medium text-tb-muted'>.ru</span>
      </span>
    </Link>
  )
}
