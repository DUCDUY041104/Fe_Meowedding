import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Photography from './pages/Photography'
import Films from './pages/Films'
import Pricing from './pages/Pricing'
import Faqs from './pages/Faqs'
import Albums from './pages/Albums'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-[#333] font-sans selection:bg-black selection:text-white">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/photography" element={<Photography />} />
          <Route path="/films" element={<Films />} />
          <Route path="/albums" element={<Albums />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/faqs" element={<Faqs />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
