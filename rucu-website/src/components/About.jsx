import fellowship from "../assets/about/fellowship.jpg"
import worship from "../assets/about/worship.jpg"


function About(){
    return(
        <section id="about" className="about">
               <div className="about-container">
            
                {/*LEFT SIDE-PHOGRAPHS*/}
                      <div className="about-images">
                    <img src={fellowship} alt="RUCU students fellowshipping" />
                    <img src={worship} alt="RUCU students worship session"  />
                </div>
        


                {/*RIGHT SIDE-ABOUT INFORMATION*/}
           <div className="about-content">
                <p className="about-label">ABOUT US</p>

                <h2>Who We Are</h2>

                <p>
                    Rongo University Christian Union is a community of students committed to growing in faith, building meaningful relationships and serving God and others
                </p>

                <p>
                    We provide a place where students can fellowship,study God's Word,Discover their gifts and make a positive impact within the university and beyond.
                </p>

                <button className="learn-more-btn">Learn More</button>

                <div className="about-stats">
                    <div className="stat">
                        <h3>2000+</h3>
                        <p>Students</p>
                    </div>

                    <div className="stat">
                        <h3>10+</h3>
                        <p>Ministries</p>
                    </div>
                </div>


            </div>
         </div>
        </section>
    )
}

export default About