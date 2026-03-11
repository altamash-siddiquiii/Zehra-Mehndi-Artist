const About = () => {
    return (
        <section id="about" className="about-section py-5">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                        <div className="about-image-wrapper pt-5 pe-md-3">
                            <img
                                src="/zehramehndiartist.jpeg"
                                alt="Zehra Mehndi Artist"
                                className="img-fluid rounded shadow-lg pt-1"
                                loading="lazy"
                            />
                            <div className="about-badge">
                                <i className="fas fa-certificate"></i>
                                <span>Professional Artist</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="about-content">
                            <h2 className="section-title mb-4">
                                <span className="title-decoration">About Me</span>
                            </h2>
                            <p className="lead mb-4">
                                Hello! I'm Zehra, a passionate mehndi artist bringing the ancient art of henna to life in Kerala, India.
                            </p>
                            <p className="mb-4">
                                With years of dedicated practice and a genuine love for this beautiful tradition, I've had the honor of being part of countless celebrations, from intimate gatherings to grand weddings. Each design I create is more than just art—it's a story, a memory, and a connection to centuries of cultural heritage.
                            </p>
                            <p className="mb-4">
                                My journey into mehndi artistry began with fascination for the intricate patterns and the joy they bring to people's special moments. Today, I specialize in multiple styles including traditional Indian designs, elegant Arabic patterns, detailed Pakistani motifs, and contemporary Western-inspired creations. Whether you're a bride preparing for your big day or someone celebrating a festival, I pour my heart into every stroke.
                            </p>
                            <p className="mb-4">
                                What sets my work apart is my commitment to using only natural, high-quality henna that's safe for all skin types. I believe in creating not just beautiful designs, but also ensuring a comfortable and enjoyable experience for every client.
                            </p>
                            <div className="about-stats mt-5">
                                <div className="row g-4">
                                    <div className="col-6 col-md-3">
                                        <div className="stat-box">
                                            <h3>500+</h3>
                                            <p>Happy Clients</p>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="stat-box">
                                            <h3>7+</h3>
                                            <p>Years Experience</p>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="stat-box">
                                            <h3>100%</h3>
                                            <p>Natural Henna</p>
                                        </div>
                                    </div>
                                    <div className="col-6 col-md-3">
                                        <div className="stat-box">
                                            <h3>1000+</h3>
                                            <p>Unique Designs</p>
                                        </div>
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

export default About;