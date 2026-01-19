import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navigation() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <NavLink to="/" className={({isActive}) => isActive ? 'active' : ''} end>
          Home
        </NavLink>
        <NavLink to="/favorites" className={({isActive}) => isActive ? 'active' : ''}>
          Favorites
        </NavLink>
      </div>
    </nav>
  )
}
