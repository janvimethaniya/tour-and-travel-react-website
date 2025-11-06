import React from 'react'
import './Hero.css'
import heroImage from '../assets/1.jpg'
const Hero = () => {
  return (
    <div>
      <div className="hero">
       <img src={heroImage} alt="" />
          <h1>Explore the World with Us</h1>
          <p>Your adventure starts here. Discover new places, cultures, and experiences.</p>
          <button className="hero-button">Get Started</button>
        </div>
    
    </div>
  )
}

export default Hero
