import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
      Header
      <Link to="/">Home</Link>
      <Link to="/About">About</Link>
      <Link to="/Service">Service</Link>
    </div>
  )
}

export default Header
