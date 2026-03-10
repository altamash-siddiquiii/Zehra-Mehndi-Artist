const Services = () => {
    const services = [
        {
            icon: 'fas fa-ring',
            title: 'Bridal Mehndi',
            description: 'Exquisite and elaborate designs for your special day. From traditional full-hand patterns to contemporary bridal art, I create stunning mehndi that complements your wedding attire and makes you feel absolutely beautiful.',
            features: ['Full hand & feet designs', 'Personalized patterns', 'Premium quality henna', 'Long-lasting color']
        },
        {
            icon: 'fas fa-hand-sparkles',
            title: 'Arabic Mehndi',
            description: 'Bold and elegant Arabic patterns featuring flowing designs with open spaces. Perfect for those who love a modern, sophisticated look that highlights the natural beauty of your hands with striking floral and vine motifs.',
            features: ['Bold patterns', 'Quick application', 'Modern designs', 'Perfect for parties']
        },
        {
            icon: 'fas fa-mosque',
            title: 'Indian Traditional',
            description: 'Intricate and detailed traditional Indian mehndi with elaborate patterns covering hands and feet. These timeless designs feature peacocks, paisleys, and complex geometrical patterns that tell a story.',
            features: ['Detailed artwork', 'Cultural motifs', 'Full coverage', 'Festival perfect']
        },
        {
            icon: 'fas fa-star-and-crescent',
            title: 'Pakistani Style',
            description: 'Beautiful fusion of Arabic and Indian styles with unique Pakistani elements. These designs combine the best of both worlds with intricate details and bold strokes creating a distinctive look.',
            features: ['Fusion designs', 'Unique patterns', 'Elegant finish', 'Versatile styles']
        },
        {
            icon: 'fas fa-palette',
            title: 'Western Contemporary',
            description: 'Modern and minimalistic designs perfect for contemporary occasions. From simple wrist bands to geometric patterns, these designs offer a fresh take on traditional henna art.',
            features: ['Minimalist designs', 'Modern aesthetics', 'Quick & stylish', 'Perfect for beginners']
        },
        {
            icon: 'fas fa-calendar-day',
            title: 'Party & Events',
            description: 'Special designs for all occasions including festivals, parties, and celebrations. Whether it\'s Eid, Diwali, or any special gathering, I create mehndi that adds charm to your celebration.',
            features: ['Custom designs', 'Group bookings', 'Flexible timing', 'All occasions']
        }
    ];

    return (
        <section id="services" className="services-section py-5">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">
                        <span className="title-decoration">My Services</span>
                    </h2>
                    <p className="section-subtitle">
                        Explore the diverse range of mehndi styles I offer, each crafted with precision and passion
                    </p>
                </div>
                <div className="row g-4">
                    {services.map((service, index) => (
                        <div key={index} className="col-lg-4 col-md-6">
                            <div className="service-card h-100">
                                <div className="service-icon">
                                    <i className={service.icon}></i>
                                </div>
                                <h3 className="service-title">{service.title}</h3>
                                <p className="service-description">{service.description}</p>
                                <ul className="service-features">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <i className="fas fa-check-circle me-2"></i>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-5">
                    <div className="service-note">
                        <i className="fas fa-info-circle me-2"></i>
                        <span>All services use 100% natural, organic henna that is safe for all skin types. Custom designs available upon request.</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;