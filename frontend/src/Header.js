import React from 'react'
import './Header.css'
import { FiHeart, FiSearch, FiUser, FiPlus } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { FiShoppingCart } from "react-icons/fi";

const Header = () => {
  return (
    <>
      <div className='scroll-container'>
        <marquee>Free Shipping Available</marquee>
      </div>

      <div className='header-container'>
        <div>
          { <img 
            height={'70px'} 
            src='https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg' 
            alt='logo' 
          /> }
        </div>

        <div className='manu'>
          <Link to='/home' style={{ color: 'white' }}>Home</Link>
          <Link to='/shop' style={{ color: 'white' }}>Shop</Link>
          <Link to='/cato' style={{ color: 'white' }}>Category</Link>
        </div>

        <div
  className="icon"
  style={{
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  }}
>
  <FiSearch color="white" size={20} style={{ cursor: 'pointer' }} />

  <Link
    to="/login"
    style={{ color: 'white', display: 'flex', alignItems: 'center' }}
  >
    <FiUser size={20} />
  </Link>

  <FiHeart color="white" size={20} style={{ cursor: 'pointer' }} />

  <Link
    to="/addPro"
    style={{ color: 'white', display: 'flex', alignItems: 'center' }}
  >
    <FiPlus size={20} />
  </Link>
 <Link style={{color:'white'}}to="/cart">
             <FiShoppingCart size={25} />
          </Link>
</div>
      </div>
    </>
  )
}

export default Header