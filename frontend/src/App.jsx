
import './App.css'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Users from './Users'
import CreateUser from './CreateUser'
import UpdateUser from './UpdateUser'

function App() {
  return (
    <div className="App">
      {/* Navigation Header */}
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <div className="navbar-nav ms-auto">
            <a className="btn nav-link bg-light rounded p-3 fw-bold" href="/">
              All Users
            </a>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <BrowserRouter>
          <Routes>
            {/* Route configuration */}
            <Route path='/' element={<Users/>} />
            <Route path='/users' element={<Users/>} />
            <Route path='/create' element={<CreateUser />} />
            <Route path='/update/:id' element={<UpdateUser />} />
            <Route path='*' element={<Navigate to='/' replace />} />
          </Routes>
        </BrowserRouter>
      </main>

    </div>
  )
}

export default App
