import React from 'react'
import './Company.css'

const Company = () => {
  return (
    <div className='company'>
      <div className="company-hero">
        <h1>About NEXCART</h1>
        <p>Your one-stop shop for everything you love.</p>
      </div>

      <div className="company-section">
        <h2>Our Mission</h2>
        <p>NEXCART started with a simple idea — make online shopping
        easy, fast, and reliable for everyone.</p>
      </div>

      <div className="company-section">
        <h2>Our Story</h2>
        <p>From a small startup to a growing platform, we've worked
        hard to bring quality products at the best prices to your doorstep.</p>
      </div>

      <div className="company-stats">
        <div><h3>10K+</h3><p>Happy Customers</p></div>
        <div><h3>500+</h3><p>Products</p></div>
        <div><h3>50+</h3><p>Cities Served</p></div>
      </div>
    </div>
  )
}

export default Company