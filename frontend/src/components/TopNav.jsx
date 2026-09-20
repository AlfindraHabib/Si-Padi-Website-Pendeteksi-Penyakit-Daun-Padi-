import { NavLink } from 'react-router-dom'

const navLinkClass = ({ isActive }) =>
  isActive
    ? 'text-primary dark:text-primary-fixed font-bold font-label-lg text-label-lg px-3 py-2 rounded-lg'
    : 'text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-variant/50 transition-colors px-3 py-2 rounded-lg font-label-lg text-label-lg'

export default function TopNav() {
  return (
    <header className="w-full top-0 sticky z-50 bg-surface-container-low dark:bg-surface-container-high shadow-sm">
      <div className="flex items-center justify-between px-container-margin py-base w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-6">
          <h1 className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">
            Si Padi
          </h1>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/" className={navLinkClass} end>
              Beranda
            </NavLink>
            <NavLink to="/deteksi" className={navLinkClass}>
              Deteksi
            </NavLink>
            <NavLink to="/pengetahuan" className={navLinkClass}>
              Pengetahuan
            </NavLink>
          </nav>
        </div>
        {/* <div className="flex gap-4 items-center">
          <button className="material-symbols-outlined text-primary p-2 hover:bg-surface-variant/50 transition-colors rounded-full active:scale-95 duration-200">
            account_circle
          </button>
        </div> */}
      </div>
    </header>
  )
}
