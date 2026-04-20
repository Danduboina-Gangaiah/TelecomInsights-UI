import { Outlet } from 'react-router-dom'
import Header from './Header'
import Navbar from './Navbar'

export default function MainLayout({ onLogout }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLogout={onLogout} />
      <Navbar />
      <main className="max-w-7xl mx-auto px-8 py-12">
        <Outlet />
      </main>
    </div>
  )
}
