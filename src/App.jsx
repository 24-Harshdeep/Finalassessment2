import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Details from './pages/Details'
import Favourites from './pages/Favourites'

export default function App() {
  return (
    <div className="app-root">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<Details />} />
          <Route path="/favorites" element={<Favourites />} />
        </Routes>
      </main>
    </div>
  )
}
