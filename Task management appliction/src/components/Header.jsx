import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <>
    <div className='header'>
        <div className='logo'>
           <a href=''> <img className='logo-img' src="src\assets\logo.png" alt="" /></a>
        </div>
        <div className='logo-name'>
         <h1>Listify</h1>
        </div>
        <div className='navebar'>
          <a href=''><li>About us</li></a>
          <a href=''><li className='one'>Contacts</li></a>      
        </div>
    </div>
    <hr />
    </>
  )
}

export default Header