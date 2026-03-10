import { useState, useEffect } from 'react';

const Navbar = ({ activeSection, scrollToSection }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About' },
        { id: 'services', label: 'Services' },
        { id: 'gallery', label: 'Gallery' },
        { id: 'contact', label: 'Contact' }
    ];

    const handleMenuClick = (id) => {
        scrollToSection(id);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`navbar navbar-expand-lg fixed-top ${isScrolled ? 'navbar-scrolled' : ''}`}>
            <div className="container">
                <a className="navbar-brand" href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
                    <i className="fas fa-spa me-2"></i>
                    Zehra Mehndi Artist
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`}>
                    <ul className="navbar-nav ms-auto">
                        {menuItems.map(item => (
                            <li className="nav-item" key={item.id}>
                                <a
                                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                                    href={`#${item.id}`}
                                    onClick={(e) => { e.preventDefault(); handleMenuClick(item.id); }}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;