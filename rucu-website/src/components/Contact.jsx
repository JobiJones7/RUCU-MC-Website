function Contact(){
    return(
        <section id="contact" className="contact">
            <div className="section-heading">
                <p className="section-label">GET IN TOUCH</p>
                <h2>Contact RUCU</h2>
                <p>
                    Have a question or want to connect with us ? We'd love to hear from you
                </p>
            </div>

            <div className="contact-container">

                <div className="contact-info">
                    <h3>Let's Connect</h3>

                    <p>
                        Whether you want to join RUCU , as a question or learn more about our activities , feel free to reach out.
                    </p>

                    <div className="contact-item">
                        <h4>Location</h4>
                        <p>Rongo University , Rongo , Kenya</p>
                    </div>

                    <div className="contact-item">
                        <h4>Email</h4>
                        <p>rongouniversitychristianunion@gmail.com</p>
                    </div>

                    <div className="contact-item">
                        <h4>Phone</h4>
                        <p>+254745929799</p>
                    </div>
                </div>

                <form className="contact-form">
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input
                         type=" text" 
                         id="name"
                         placeholder="Your name"
                         />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                         type="email" 
                         id="email"
                         placeholder="Your email"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea  
                        id="message"
                        rows="5"
                        placeholder="Write your message....."
                        ></textarea>
                    </div>


                    <button type="submit">Send Message</button>
                </form>
            </div>
        </section>
    )
}

export default Contact