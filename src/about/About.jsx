import React from 'react'
import './about.css'
import about1 from '../assets/45.jpg'
import Navbar from '../componet/Navbar'
import Footer from '../footer/Footer'
const About = () => {
  return (
    <div>
        <Navbar />
      <div className='about'>
        <img src={about1} alt="" />
        <div className='about1'>
            <h1>About</h1>
        </div>
      </div>
      <div className='history'>
        <h1>Our History</h1>
        <p>
          Founded in 2010, TravelSite has been dedicated to providing
     </p>
      </div>
      <div className='history1'>
        <h1>Our mission</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero deserunt excepturi laboriosam iure minus, et accusamus autem? Quis, commodi illo earum sunt, quos quae labore, recusandae facilis consequuntur suscipit deserunt.</p>
      </div>
      <div className='history3'>
        <h1>Our Vision</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero deserunt excepturi laboriosam iure minus, et accusamus autem? Quis, commodi illo earum sunt, quos quae labore, recusandae facilis consequuntur suscipit deserunt.</p>
      </div>
      <Footer />
    </div>
    
  )
}

export default About
