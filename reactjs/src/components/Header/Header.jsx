import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <section className="h-wrapper">
    <div className="h-container">

     <img src="./logo book.webp" alt="book Logo" width={100} />

    <div className="h-menu"> <a href=""> Book Self </a> 
    <a href="">Favoriate Books</a> 
    <a href="">Buy The books</a> 
    <a href="">Contact Us</a>
     <a href="">Get Started</a> <button >
       <a href="">Contact Us</a> 
       </button> </div>
    </div>
    </section>
  )
}

export default Header
