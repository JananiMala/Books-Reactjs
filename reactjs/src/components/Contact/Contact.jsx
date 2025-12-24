import React from 'react';
import './contact.css';


const Contact = () => {
  return (
    <section className="c-wrapper">
      <div className="padding innerwidth flexCenter c-container">
        
        {/* Left Side */}
        <div className="flexColStart c-left">
          <span className="orangeText">Our Contacts</span>
          <span className="primaryText">Easy to Contact Us</span>
          <span className="secondaryText">
            We are always ready to help by providing the best service. 
            We believe good communication can make your life better.
          </span>

          <div className="flexColStart contactModes">
            
            {/* Call Mode */}
            <div className="flexColStart row">
              <div className="flexColcenter contactModeItem">
                <div className="flexStart">
                  <div className="flexCenter icon"></div>
                  <div className="flexColStart detail">
                    <span>Call</span>
                    <span>021 123 145 14</span>
                  </div>
                </div>
                <div className="flexCenter button">Call Now</div>
              </div>
            </div>

            {/* Chat Mode */}
            <div className="flexColStart row">
              <div className="flexColcenter contactModeItem">
                <div className="flexStart">
                  <div className="flexCenter icon"></div>
                  <div className="flexColStart detail">
                    <span>Chat</span>
                    <span>021 123 145 14</span>
                  </div>
                </div>
                <div className="flexCenter button">Chat Now</div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side */}
        <div className="c-right">
          <div className="image-container">
            <img src="./contact img.jpg" alt="Contact Us" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
