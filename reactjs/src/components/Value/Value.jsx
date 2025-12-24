import React from 'react'
import './Value.css'
const Value = () => {
  return (
    <section className="v-wrapper">

   <div className="padding innerwidth flexcontend v-center">
    {/* left side */}
    <div className="v-left">
        <div className="image-container">
          <img src="libraray logo.jpg" alt="library logo" />
        </div>
    </div>

    {/* right side */}
  <div className="flexColStart v-right">
    <span>Our Value Book in Mind</span>
    <span>Value We Give to  you</span>
    <span>
        We also ready to Give Up in your Space of this Mind
        <br />
        We believe a good Knowledge For You Spend time with book Learn Knowledy
    </span>
  </div>
   </div>

    </section>
   

  )
}

export default Value