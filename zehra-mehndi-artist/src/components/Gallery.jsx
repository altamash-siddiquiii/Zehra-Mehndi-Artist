import { useState } from 'react';

const Gallery = () => {
    const [showAll, setShowAll] = useState(false);

    const images = [
        {
            url: '/mehndi-images/bridal-mehndi-design.jfif',
            title: 'Bridal Mehndi Design',
            category: 'Bridal'
        },
        {
            url: '/mehndi-images/arabic-mehndi-pattern.jpg',
            title: 'Arabic Pattern',
            category: 'Arabic'
        },
        {
            url: '/mehndi-images/traditional-indian-mehndi.jpg',
            title: 'Traditional Indian Design',
            category: 'Indian'
        },
        {
            url: '/mehndi-images/contemporary-elegant-hand-art.jpg',
            title: 'Elegant Hand Art',
            category: 'Contemporary'
        },
        {
            url: '/mehndi-images/pakistani-intricate-mehndi.jpg',
            title: 'Intricate Patterns',
            category: 'Pakistani'
        },
        {
            url: '/mehndi-images/indian-festive-mehndi-design.jpg',
            title: 'Festive Design',
            category: 'Indian'
        },
        {
            url: '/mehndi-images/western-modern-mehndi.jpg',
            title: 'Modern Mehndi',
            category: 'Western'
        },
        {
            url: '/mehndi-images/bridal-feet-mehndi-design.jfif',
            title: 'Bridal Feet Design',
            category: 'Bridal'
        },
        {
            url: '/mehndi-images/traditional-detailed-mehndi-art.jpg',
            title: 'Detailed Artwork',
            category: 'Traditional'
        },
        {
            url: '/mehndi-images/arabic-elegant-mehndi.jpg',
            title: 'Arabic Elegance',
            category: 'Arabic'
        },
        {
            url: '/mehndi-images/contemporary-party-mehndi.jpg',
            title: 'Party Special',
            category: 'Contemporary'
        },
        {
            url: '/mehndi-images/bridal-wedding-mehndi.jpg',
            title: 'Wedding Special',
            category: 'Bridal'
        }
    ];

    const displayedImages = showAll ? images : images.slice(0, 4);

    return (
        <section id="gallery" className="gallery-section py-5">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">
                        <span className="title-decoration">Gallery</span>
                    </h2>
                    <p className="section-subtitle">
                        Take a look at some of my recent work and get inspired for your next design
                    </p>
                </div>
                <div className="row g-4">
                    {displayedImages.map((image, index) => (
                        <div
                            key={index}
                            className="col-lg-3 col-md-6 col-sm-6 col-12"
                        >
                            <div className="gallery-item">
                                <img
                                    src={image.url}
                                    alt={image.title}
                                    className="img-fluid gallery-image"
                                    loading="lazy"
                                />
                                <div className="gallery-overlay">
                                    <div className="gallery-info">
                                        <h5>{image.title}</h5>
                                        <p className="gallery-category">
                                            <i className="fas fa-tag me-2"></i>
                                            {image.category}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {!showAll && (
                    <div className="text-center mt-5">
                        <button
                            className="btn btn-primary btn-lg show-all-btn"
                            onClick={() => setShowAll(true)}
                        >
                            <i className="fas fa-images me-2"></i>
                            Show All Designs
                        </button>
                    </div>
                )}
                {showAll && (
                    <div className="text-center mt-5">
                        <button
                            className="btn btn-outline-primary btn-lg"
                            onClick={() => {
                                setShowAll(false);
                                document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            <i className="fas fa-chevron-up me-2"></i>
                            Show Less
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Gallery;