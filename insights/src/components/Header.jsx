import { useNavigate } from 'react-router-dom'

export default function Header({ onLogout }) {
  const navigate = useNavigate()
  const userName = localStorage.getItem('userName') || 'User'

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userName')
    onLogout()
    navigate('/login')
  }

  return (
    <header className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 text-white shadow-xl border-b border-orange-700/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-xl font-bold">⚡</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Incedo Inc</h1>
            <p className="text-slate-400 text-xs font-medium">Telecom Insights Platform</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-slate-400 font-medium">Welcome back,</p>
            <p className="font-semibold text-white text-sm">{userName}</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center font-bold text-white shadow-lg">.
            {userName.charAt(0).toUpperCase()}
          </div>
          <button
            onClick={handleLogout}
            className="ml-2 px-4 py-2 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-red-500/50 transform hover:scale-105 text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
