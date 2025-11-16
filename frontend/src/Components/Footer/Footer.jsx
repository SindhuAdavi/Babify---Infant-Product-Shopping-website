import React from "react"
import './Footer.css'
import footer_logo from '../assets/img/logo.jpg'
import insta_logo from '../assets/img/insta logo.png'
import pinterest_logo from '../assets/img/pinterest logo.jpg'
import whatsapp_logo from '../assets/img/w logo.jpg'
const Footer=()=>{

    return(
        <div className="footer">
            <div className="footer-logo">
                <img src={footer_logo} alt="" />
                <p>BABIFY</p>
            </div>
            <ul className="footer-links">
                <li>Company</li>
                <li>Products</li>
                <li>Offices</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <div className="footer-social-icon">
                <div className="footer-icons-container">
                    <img src={insta_logo} alt="" className="icon" />
                </div>
                <div className="footer-icons-container">
                    <img src={pinterest_logo} alt="" className="icon"/>
                </div>
                <div className="footer-icons-container">
                    <img src={whatsapp_logo} alt="" className="icon" />
                </div>
            </div>
            <div className="footer-copyright">
                <hr />
                <p>Copyright @ 2024 - All Right Reserved.</p>
            </div>
        </div>
    )
}
export default Footer
