
import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-container" id="contacts">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>Contact Us</h3>
                    <div className="contact-details">
                        <div className="contact-item">
                            <p><strong>Enquiry:</strong> <a href="tel:+917907688840">+91 79076 88840</a></p>
                        </div>
                        <div className="contact-item">
                            <p><strong>Email:</strong> <a href="mailto:vishnupadanilam@gmail.com">vishnupadanilam@gmail.com</a></p>
                        </div>
                    </div>
                </div>

                <div className="footer-section">
                    <h3>Visit Our Studio</h3>
                    <address>
                        <p>Opposite Panchayat Building, Padanilam</p>
                        <p>Nooranad, Alappuzha</p>
                        <p>Kerala, PIN: 690529</p>
                    </address>
                </div>

                <div className="footer-section">
                    <h3>Moments Wedding Studio</h3>
                    <p>Capturing the magic of your special moments with elegance and style. Let us tell your story.</p>
                    
                    <div className="social-links">
                        <a href="https://www.instagram.com/moments_wedding_studio?igsh=dWszMGphOGVoamxl" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                        </a>
                        <a href="https://wa.me/919846475102" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                        </a>
                        <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2025 Moments Wedding Studio. All rights reserved.</p>
                <p>
                    Made with <span className="footer-heart">♥</span> by Nithin
                </p>
            </div>

            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="scroll-to-top" aria-label="Scroll to top">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
            </button>
        </footer>
    );
};

export default Footer;
