// Lianlian Shen c0945951
// Main App component - Handles routing and navigation for the application

import './App.css'
import {BrowserRouter, Routes, Route, Navigate, Link, useNavigate} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
// Import page components
import Users from './Users'
import CreateUser from './CreateUser'
import UpdateUser from './UpdateUser'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'

// Navigation component - Displays header with logout button
function Navigation() {
  const navigate = useNavigate()
  // Check if user is authenticated by looking at localStorage
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'

  // Handle logout - clear auth data and redirect to login
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('username')
    navigate('/login')
  }

  // Hide navigation if not authenticated
  if (!isAuthenticated) {
    return null
  }

  return (
    <nav>
      <div className="container-fluid">
              <button 
                className="nav-link btn btn-lin text-primary border-0" 
                onClick={handleLogout}
                style={{ textDecoration: 'none' }}
              >
                Logout
              </button>
      </div>
    </nav>
  )
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        
        <main className="main-content">
          <Routes>
            {/* Login page route */}
            <Route path='/login' element={<Login />} />
            {/* Default route - redirect to users list if authenticated */}
            <Route 
              path='/' 
              element={
                <ProtectedRoute>
                  <Navigate to="/users" replace />
                </ProtectedRoute>
              } 
            />
            {/* Users list page - shows all users with data grid */}
            <Route 
              path='/users' 
              element={
                <ProtectedRoute>
                  <Users/>
                </ProtectedRoute>
              } 
            />
            {/* Create new user page */}
            <Route 
              path='/create' 
              element={
                <ProtectedRoute>
                  <CreateUser />
                </ProtectedRoute>
              } 
            />
            {/* Edit user page - uses URL parameter for user ID */}
            <Route 
              path='/update/:id' 
              element={
                <ProtectedRoute>
                  <UpdateUser />
                </ProtectedRoute>
              } 
            />
            {/* Catch-all route - redirects to users or login depending on auth status */}
            <Route 
              path='*' 
              element={
                localStorage.getItem('isAuthenticated') === 'true' 
                  ? <Navigate to='/users' replace /> 
                  : <Navigate to='/login' replace />
              } 
            />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  )
}


export default App
