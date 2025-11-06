import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">Travel.</div>
        <ul className="nav-links">
           <li><Link to="/">Home</Link></li>
         
         <li><Link to="/about">About</Link></li>
          <li><Link to="/destination1">Destination</Link></li>
          <li typeof='btn'><Link to="/book">Book Now</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
