import React from 'react'
import './footer.css'
const footer = () => {
  return (
    <section className="f-wrapper">
        <div className="paddings innerwidth f-wrapper">

            <div className="f-left">
                <img src="logo book.webp" alt="" width={120} />
                <span className="text">
                        Our vision books is to make people <br /> 
                        the best place giveup your knowledge.
                </span>
            </div>
            <div className="f-right" >
                <span className="details">Information</span><br /><br />
                <span className="contend">145 TamilNadu, FL 4571, Thiruchy</span>

                <div className='f-menu'>
                    <span>Property</span>
                    <span>Services</span>
                    <span>Products</span>
                    <span>About Us</span>
                </div>
            </div>
        </div>
    </section>
  )
}

export default footer
