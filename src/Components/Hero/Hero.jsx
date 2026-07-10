import React from "react"
import './hero.css'
import hand_icon from '../../assets/hand_icon.png'
import arrow_icon from '../../assets/arrow.png'
import hero_image from '../../assets/male.png'


const Hero = () => {
    return (
        <div className="hero">
            <div className="hero-left">
                <h2>New arrivals only</h2>
                <div>
                    <div className="hand-hand-icon">
                        <p>New</p>
                        <img src={hand_icon} alt=""/>
                    </div>
                    <p>Collection</p>
                    <p>For everyone</p>
                </div>
                <div className="hero-latest-btn">
                    <div>Latest collection</div>
                    <img src={arrow_icon} alt=""/>
                </div>
            </div>
            <div className="hero-right">
                <img src={hero_image} alt=""/>
            </div>
        </div>
    )
}

export default Hero