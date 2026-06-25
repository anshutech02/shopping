import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css';

function Navbar() {
  return (
    <div className='container'>
    <nav>
      <Link to='/'>Home</Link>
      <Link to='/products'>Products</Link>
      <Link to='/cart'>Cart</Link>
      </nav>
    </div>
  )
}

export default Navbar;