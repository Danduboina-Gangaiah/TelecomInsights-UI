
import { Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Signup from './pages/Signup'
import MainLayout from './components/MainLayout'
import PageOne from './pages/PageOne'
import PageTwo from './pages/PageTwo'
import PageThree from './pages/PageThree'
import PageFour from './pages/PageFour'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleLogin = () => {
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={<Login onLoginSuccess={handleLogin} />} 
      />
      <Route 
        path="/signup" 
        element={<Signup onSignupSuccess={handleLogin} />} 
      />
      
      {isAuthenticated ? (
        <Route path="/" element={<MainLayout onLogout={handleLogout} />}>
          <Route index element={<PageOne />} />
          <Route path="page-one" element={<PageOne />} />
          <Route path="page-two" element={<PageTwo />} />
          <Route path="page-three" element={<PageThree />} />
          <Route path="page-four" element={<PageFour />} />
        </Route>
      ) : (
        <Route path="/*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  )
}

export default App
