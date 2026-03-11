const Home = ({ scrollToSection }) => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <div className="row align-items-center min-vh-100">
                    <div className="col-lg-8 mx-auto mt-5 text-center">
                        <h1 className="hero-title mt-md-0 mt-3 mx-2 animate-fade-in">
                            Welcome to Zehra Mehndi Artist
                        </h1>
                        <p className="hero-subtitle animate-fade-in-delay">
                            Transforming hands into works of art with intricate henna designs
                        </p>
                        <p className="hero-description animate-fade-in-delay-2">
                            Specializing in Arabic, Indian, Pakistani, Western & Bridal Mehndi Designs in Kerala, India
                        </p>
                        <div className="hero-buttons animate-fade-in-delay-3">
                            <button
                                className="btn btn-primary btn-lg me-3 mb-3"
                                onClick={() => scrollToSection('contact')}
                            >
                                <i className="fas fa-calendar-check me-2"></i>
                                Book Appointment
                            </button>
                            <button
                                className="btn btn-outline-light btn-lg mb-3"
                                onClick={() => scrollToSection('gallery')}
                            >
                                <i className="fas fa-images me-2"></i>
                                View Gallery
                            </button>
                        </div>
                        <div className="hero-features mt-5">
                            <div className="row g-4">
                                <div className="col-md-4">
                                    <div className="feature-box">
                                        <i className="fas fa-award feature-icon"></i>
                                        <h5>Professional Artist</h5>
                                        <p>Years of experience in mehndi artistry</p>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="feature-box">
                                        <i className="fas fa-leaf feature-icon"></i>
                                        <h5>Natural Henna</h5>
                                        <p>100% organic and skin-safe products</p>
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="feature-box">
                                        <i className="fas fa-heart feature-icon"></i>
                                        <h5>Custom Designs</h5>
                                        <p>Personalized patterns for every occasion</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;