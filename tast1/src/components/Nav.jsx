import React from 'react'

const Nav = () => {
  return (
    <div className='nav'>
        <div>
            <h2>Horizon Courts</h2>
        </div>
        <div className='nav_center'>
            <h5>About Us</h5>
            <h5>Services</h5>
            <h5>Coaches</h5>
            <h5>Events</h5>
            <h5>Contacts</h5>
        </div>
        <div>
            <button className='nav_btn'>
            <p className='nav_btn_text'>Book Now</p>
            </button>
        </div>
        
    </div>
  )
}

export default Nav