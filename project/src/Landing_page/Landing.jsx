import React from 'react'
import './landing.css'

import Button from '../components/button/Button'
import { Link } from 'react-router-dom'

function Landing() {
  return (
    <div className='bodycont'>
      <div className='maincont'>
        <h1 className='landheading'>Choose your access</h1>

        <div className='btncont'>
          <div className="landingcard">
            <img src="/Visual data-rafiki.png" height={300} alt="" />
            <Link to="/user" className="link">
              <Button name="User" />
            </Link>
          </div>

          

           <div className="landingcard">
            <img src="/Pharmacist-bro.png" height={300} alt="" />
            <Link to="/admin" className="link">
             <Button name="Admin" />
            </Link>
           </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
