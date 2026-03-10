const Footer = ({ scrollToSection }) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="row g-4">
                        {/* About Section */}
                        <div className="col-lg-4 col-md-6">
                            <h4 className="footer-heading">
                                <i className="fas fa-spa me-2"></i>
                                Zehra Mehndi Artist
                            </h4>
                            <p className="footer-text">
                                Bringing the timeless art of henna to life with passion and precision. Based in Kerala, India, serving clients with beautiful mehndi designs for all occasions.
                            </p>
                            <div className="footer-social">
                            <a href="https://wa.me/+919526837564" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                                    <i className="fab fa-whatsapp"></i>
                                </a> 
                                <a href="https://www.instagram.com/zehramehndiartistkochi" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <i className="fab fa-instagram"></i>
                                </a>
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                    <i className="fab fa-facebook"></i>
                                </a>
                                <a href="https://youtube.com/@ZehraMehndiArtist" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                                    <i className="fab fa-youtube"></i>
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="col-lg-2 col-md-6">
                            <h4 className="footer-heading">Quick Links</h4>
                            <ul className="footer-links">
                                <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a></li>
                                <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a></li>
                                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a></li>
                                <li><a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}>Gallery</a></li>
                                <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li>
                            </ul>
                        </div>

                        {/* Services */}
                        <div className="col-lg-3 col-md-6">
                            <h4 className="footer-heading">Our Services</h4>
                            <ul className="footer-links">
                                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Bridal Mehndi</a></li>
                                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Arabic Design</a></li>
                                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Indian Traditional</a></li>
                                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Pakistani Style</a></li>
                                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Western Contemporary</a></li>
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div className="col-lg-3 col-md-6">
                            <h4 className="footer-heading">Contact Info</h4>
                            <ul className="footer-contact">
                                <li>
                                    <i className="fas fa-map-marker-alt"></i>
                                    <span>Azadi Lane, Vi-Padi, Amrita Road, Edappally, Kochi, India (682024)</span>
                                </li>
                                <li>
                                    <i className="fas fa-phone"></i>
                                    <span><a href="tel:+919526837564">+91 95268 37564</a></span>
                                </li>
                                <li>
                                    <i className="fas fa-envelope"></i>
                                    <span><a href="mailto:zehramehndiartist@gmail.com">zehramehndiartist@gmail.com</a></span>
                                </li>
                                <li>
                                    <i className="fas fa-clock"></i>
                                    <span>24 Hours (All days)</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                            <p className="mb-0">
                                © {currentYear} Zehra Mehndi Artist. All Rights Reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            <p className="mb-0">
                                Made with <i className="fas fa-heart text-danger"></i> by <a href="https://wa.me/+919354005039?text=Hello, I want to hire you for my website">Altamash Siddiqui</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;