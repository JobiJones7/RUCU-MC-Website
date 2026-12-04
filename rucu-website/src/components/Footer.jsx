function Footer(){
    return(
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-about">
                    <h2>RUCU</h2>
                    <p>Rongo University Christian Union</p>
                    <p>
                        Growing in faith , serving with love and building a Christ-centered community.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <a href="#">Home</a>
                    <a href="#about">About Us</a>
                    <a href="#events">Events</a>
                    <a href="#ministries">Ministries</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-connect">
                    <h3>Connect With Us</h3>
                    <p>Rongo University , Rongo , Kenya</p>
                    <p>Join us in fellowship and service.</p>
                </div>

                <div className="footer-bottom">
                    <p>
                        @{new Date().getFullYear()}Rongo University Christian Union.
                        All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer