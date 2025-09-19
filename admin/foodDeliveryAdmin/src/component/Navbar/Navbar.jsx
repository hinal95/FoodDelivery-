import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assests'

const Navbar = () => {
  return (
    <div className='nav'>
        <div>
            <img className='logo' src={assets.logo}/>
            <p>Admin panel</p>
        </div>
        
        <img className='admin' src='https://images.unsplash.com/photo-1754051486494-cfdbf29a589c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDcxfHRvd0paRnNrcEdnfHxlbnwwfHx8fHw%3D'/>
    </div>
  )
}

export default Navbar