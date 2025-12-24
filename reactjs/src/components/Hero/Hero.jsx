
import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-wrapper">
      <div className="hero-container">
        {/* Left */}
        <div className="hero-left">
          <h1>Find Your Next Book</h1>
          <p>Search from thousands of books</p>

          <div className="search-bar">
            <input type="text" placeholder="Search books..." />
            <button>Search</button>
          </div>
        </div>

        {/* Right */}
        <div className="hero-right">
          <div className="image-container">
            <img src="./book3.jpg" alt="Book" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

