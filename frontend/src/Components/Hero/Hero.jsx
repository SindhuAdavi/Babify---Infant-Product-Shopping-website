import React from "react"
import './Hero.css'
import hand_icon from '../assets/img/hand.png'
import hero_img from '../assets/img/hero3.png'
import arrow_icon from '../assets/img/right-arrow-icon-free-png.webp'
const Hero = () => {

   return(
        <div className="hero">
            <div className="hero-left">
                <h2>NEW ARRIVALS ONLY</h2>
                <div>
                    <div className="hero-hand-icon">
                        <p>New</p>
                        <img src={hand_icon} alt="" />
                        
                    </div>
                    <p>Collections</p>
                    
                    <p>For Your Little One</p>
                </div>
                <div className="hero-latest-btn">
                    <div>Latest Collection</div>
                    <img src={arrow_icon} alt="" className="arrow" />
                </div>
            </div>
            <div className="hero-right">
                <img src={hero_img} alt="" />
            </div>

        </div>
    )
}
export default Hero