import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData] = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  }, [])

  const handleLogin = (email, password) => {
    if (!userData) {
      alert("Loading data, please try again.")
      return
    }

    const user = userData.find((e) => e.email === email && e.password === password)

    if (user) {
      setUser(user.role)
      setLoggedInUserData(user)
      localStorage.setItem('loggedInUser', JSON.stringify({ role: user.role, data: user }))
    } else {
      alert("Invalid Credentials")
    }
  }

  const handleLogout = () => {
    setUser(null)
    setLoggedInUserData(null)
    localStorage.removeItem('loggedInUser')
  }

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}
      {user === 'admin' && <AdminDashboard handleLogout={handleLogout} />}
      {user === 'employee' && <EmployeeDashboard handleLogout={handleLogout} data={loggedInUserData} />}
    </>
  )
}

export default App