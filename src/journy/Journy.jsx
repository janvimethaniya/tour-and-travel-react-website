import React from 'react'
import './journy.css'
import img1 from '../assets/11.jpg'
const Journy = () => {
  return (
    <div>
      <div className='journy'>
        <img src={img1} alt="" />
        <div className='best'>
            <h1>Best Way to Start Your Journy</h1>
            <p>We offer personalized intineratiod to individual prefernce and intrests</p>
       <button className='start'>start here</button>
        </div>
      </div>
    </div>
  )
}

export default Journy
