import React from 'react'
import './Footer.css'
import '@fortawesome/fontawesome-free/css/all.min.css';

const Footer = () => {
  return (
    <div>
      <div className='footer'>
        <h1>Travel.</h1>
        <p>Choose your favourite destination.</p>
        <div className='footer-icons'>
           <i class="fa-brands fa-facebook"></i>
            <i className='fa-brands fa-instagram'></i>
            <i className='fa-brands fa-twitter'></i>
            <i className='fa-brands fa-linkedin-in'></i>
        </div>
        <div className='container'>
       <div className='project'>
        <ul>

            <li>project</li>
        <li>changelog</li>
        <li>status</li>
        <li>Licence</li>
        <li>ll version</li>
        </ul>
    <ul className='community'>
        <li>Github</li>
        <li>Issues</li>
        <li>Project</li>
        <li>Twitter</li>
    </ul>
    <ul className='help'>
        <li>Support</li>
        <li>Troubleshooting</li>
        <li>Contact us</li>
    </ul>
    <ul className='others'>
        <li>Terms of service</li>
        <li>Privacy policy</li>
        <li>Licence</li>
        <li>ll version</li>
    </ul>
       </div>
</div>
      </div>
    </div>
  )
}

export default Footer
