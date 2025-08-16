import React from 'react'
import logo from "./assets/logo.svg";
import x_ixon from './assets/rocket/x-icon.png' 
import x2_icon from './assets/rocket/x2_icon.png'

const Footer = () => {
  return (
    <div className='footer-div border-top'> 

    <div className='first-footer flex justify-between items-center '>
        <img src={logo} alt="" />
       <div className='flex gap-10 justify-center items-center '>
        <p>FAQ</p>
        <p>Terms</p>
        <p>Security</p>
       </div>
       <div className='flex gap-10 h-img '>
        <img src={x_ixon} alt=""  />
        <img src={x2_icon} alt="" />
       </div>
    </div>

    <div className='second-footer flex  justify-between'>
         <p>&copy; 2025 summon.fun. All rights reserved </p>
         <p>Options trading is associated with high risk</p>

    </div>
    
    </div>
  )
}

export default Footer