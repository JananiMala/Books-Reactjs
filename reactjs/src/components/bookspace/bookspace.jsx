import React from 'react'
import './bookspace.css'
const bookspace = () => {
  return (
    <section className="r-wrapper">
  <div className="r-container">
    <div className="r-head flexcolstart">
      <span>Best Silence Space</span>
      <span>This is Your Time</span>

      <div className="book-container">
        <div className="book-item">
          <img src="./books1.jpg" alt="books" />
          <p>Organize, Store, and read your e-book</p>
        </div>

        <div className="book-item">
          <img src="./book2.webp" alt="book2" />
          <p>The Holy Bible King James Book Library</p>
        </div>

        <div className="book-item">
          <img src="./books4.jpg" alt="books4" />
          <p>Desktop Author - Free Software to download Google e-books</p>
        </div>

        <div className="book-item">
          <img src="./books5.jpg" alt="books5" />
          <p>BookShelf</p>
        </div>
      </div>
    </div>
  </div>
</section>

  )
}


export default bookspace
