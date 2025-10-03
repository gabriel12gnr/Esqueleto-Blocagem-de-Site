import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.tsx'
import Navbar from './components/Navbar.tsx'
import Footer from './components/Footer.tsx'

import './App.css'

function App() {

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Navbar />
          <Router>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </Router>
        <Footer />
      </div>      
    </>
  )
}

export default App
