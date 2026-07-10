import React from "react"
import './Footer.css'
import logo from '../../assets/logo.png'
import { Link } from 'react-router-dom'
import instagram_icon from '../../assets/instagram_icon.png'
import pintester_icon from '../../assets/pintester_icon.png'
import whatsapp_icon from '../../assets/whatsapp_icon.png'

const Footer = () => {
    return (
        <div className="footer">
            <div className="footer-logo">
                <img src={logo} alt="logo" />
                <p>NEXCART</p>
            </div>

            <ul className="footer-links">
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            <div className="footer-social">
                <div className="footer-icons-container">
                    <img src={instagram_icon} alt="instagram" />
                </div>
                <div className="footer-icons-container">
                    <img src={pintester_icon} alt="pinterest" />
                </div>
                <div className="footer-icons-container">
                    <img src={whatsapp_icon} alt="whatsapp" />
                </div>
            </div>

            <div className="footer-copyright">
                <hr />
                <p>Copyright @ 2026 - All Rights Reserved</p>
            </div>
        </div>
    )
}

export default Footer