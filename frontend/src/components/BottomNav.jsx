import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', icon: 'home', label: 'Beranda', end: true },
  { to: '/deteksi', icon: 'photo_camera', label: 'Deteksi', end: false },
  { to: '/pengetahuan', icon: 'menu_book', label: 'Pengetahuan', end: false },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container-lowest dark:bg-inverse-surface shadow-[0_-4px_20px_rgba(21,66,18,0.1)] rounded-t-xl md:hidden">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            isActive
              ? 'flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-6 py-1 transition-all duration-300'
              : 'flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-all duration-300 px-4 py-1'
          }
        >
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {item.icon}
          </span>
          <span className="font-label-lg text-label-lg">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
