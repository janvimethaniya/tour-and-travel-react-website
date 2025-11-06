import React from 'react'
import './Destination.css'
import Taal from '../assets/2.jpg'
import Dest1 from '../assets/4.jpg'
const Destination = () => {
  return (
    <div>
      <div className="destination">
        <h1>Popular Destination</h1>
        <p>Tours give you the opportunity to see a lot, within a time frame.</p>
     </div>
      <div className='desti'>
        <h2>Taal Volcano,Batangas</h2>
       <p>Tour and travel help people explore new places and learn about different cultures. Traveling gives us joy, refreshes our minds, and helps us make new memories. It allows us to see beautiful nature, historical monuments, and modern cities. Through traveling, we meet new people and understand their way of life. Tour and travel are not only for fun but also for education and personal growth. Everyone should travel whenever they get a chance to see the wonderful world around usur and travel help people explore new places and learn about different cultures. Traveling gives us joy, refreshes our minds, and helps us make new memories. It allows us to see beaur and travel help people explore new places and learn about different cultures. Traveling gives us joy, refreshes our minds, and helps us make new memories. It allows us to see bea.</p>
      </div>
        <div className='desti'>
            <img src={Taal} alt="" id='box' />
             <img src={Dest1} alt="" id='box1' />
           
            </div>
            </div>
  
  )
}

export default Destination
