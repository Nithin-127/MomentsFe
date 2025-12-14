
import React from 'react';
import './About.css';

const About = () => {
    return (
        <section className="about-container" id="about">
            <div className="about-content">
                <div className="about-text-section">
                    <h2 className="about-title">About Our Studio</h2>
                    <p className="about-description">
                        At Moments Wedding Studio, we believe that every love story deserves to be told with passion, elegance, and authenticity. 
                        Established with a vision to capture the soulful essence of weddings, we combine artistic creativity with professional excellence.
                    </p>
                    <p className="about-description">
                        Our team is dedicated to preserving your most cherished memories. From the subtle glances to the grand celebrations, 
                        we are there to document it all, ensuring that your special day remains unforgettable for generations to come.
                    </p>
                </div>

                <div className="contact-card">
                    <h3>Get in Touch</h3>
                    
                    <div className="contact-info-item">
                        <div className="icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        </div>
                        <div className="info-content">
                            <h4>Enquiry</h4>
                            <a href="tel:+917907688840">+91 79076 88840</a>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        </div>
                        <div className="info-content">
                            <h4>Email</h4>
                            <a href="mailto:vishnupadanilam@gmail.com">vishnupadanilam@gmail.com</a>
                        </div>
                    </div>

                    <div className="contact-info-item">
                        <div className="icon-box">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        </div>
                        <div className="info-content">
                            <h4>Address</h4>
                            <p>
                                Opposite Panchayat Building, Padanilam,<br/>
                                Nooranad, Alappuzha,<br/>
                                PIN: 690529
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
