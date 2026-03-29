import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import CreateRequest from './pages/CreateRequest'
import './index.css'

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="navbar">
          <div className="logo">Creative Booking</div>
          <nav>
            <Link to="/" className="nav-link">Dashboard</Link>
            <Link to="/create" className="nav-btn">New Request</Link>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreateRequest />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
