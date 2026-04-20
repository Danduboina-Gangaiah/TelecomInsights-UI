import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  const navItems = [
    { path: '/page-one', label: 'Chat', icon: '💬' },
    { path: '/page-two', label: 'Analytics', icon: '📊' },
    { path: '/page-three', label: 'Settings', icon: '⚙️' },
    { path: '/page-four', label: 'Reports', icon: '📈' },
  ]

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex space-x-0 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-6 py-4 font-semibold transition-all duration-300 flex items-center space-x-2 whitespace-nowrap text-sm relative border-b-2 group ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-600 hover:text-indigo-600 hover:border-indigo-200'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
