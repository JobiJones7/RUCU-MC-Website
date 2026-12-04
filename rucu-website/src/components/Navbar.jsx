import { useState } from "react"
import Logo from "../assets/rucu-logo.png";

function Navbar(){
    const[menuOpen , setMenuOpen] = useState(false)
    return(
        <nav className="navbar">
            <div className="logo">
                <div className="logo-placeholder">
<img src={Logo}alt="RUCU Logo"className="navbar-logo"/>        </div>
                <span>RONGO UNIVERSITY CHRISTIAN UNION-MAIN CAMPUS</span>
            </div>
            
           
            <div className={`nav-links ${menuOpen ? "open" : ""}`}>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#events">Events</a>
                <a href="#ministries">Ministries</a>
                <a href="#gallery">Gallery</a>
                <a href="#contact">Contact</a>
            </div>

            <button className="join-btn">Join RUCU</button>
        </nav>
    )
}

export default Navbar