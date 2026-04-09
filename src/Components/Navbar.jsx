import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='font-bold gap-5 text-sm hidden sm:flex'>
         <Link to={'/'}>HOME</Link>
         <Link to={'/menu'}>MENU</Link>
         <Link to={'/blog'}>BLOG</Link>
         <Link to={'/contact'}>CONTACT</Link>
    </div>
  )
}

export default Navbar