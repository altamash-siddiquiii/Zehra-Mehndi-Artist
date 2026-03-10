import { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        message: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.phone.trim() ||
            !formData.service.trim() ||
            !formData.date.trim()
        ) {
            alert("Please fill all required fields before submitting the form.");
            return;
        }

        const whatsappNumber = "919526837564";

        const message = `
*New Mehndi Appointment Request*

Hello Zehra! You have received a new mehndi appointment request. Please check the details below:

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Service: ${formData.service}
Preferred Date: ${formData.date}

Details:
${formData.message}
        `;

        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank");
    };

    return (
        <section id="contact" className="contact-section py-5">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">
                        <span className="title-decoration">Book Your Appointment</span>
                    </h2>
                    <p className="section-subtitle">
                        Ready to get beautiful mehndi? Fill out the form below or reach out directly
                    </p>
                </div>
                <div className="row g-4">
                    <div className="col-lg-6">
                        <div className="contact-info-wrapper">
                            <h3 className="mb-4">Get In Touch</h3>
                            <p className="mb-4">
                                I'd love to hear from you! Whether you're planning a wedding, celebrating a festival, or just want to try something new, feel free to reach out. I'm based in Kerala and happy to travel for your special events.
                            </p>
                            <div className="contact-info-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <div>
                                    <h5>Location</h5>
                                    <p>Azadi Lane, Vi-Padi, Amrita Road, Edappally, Kochi, India (682024)</p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fas fa-phone"></i>
                                <div>
                                    <h5>Phone</h5>
                                    <p><a href="tel:+919526837564">+91 95268 37564</a></p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fas fa-envelope"></i>
                                <div>
                                    <h5>Email</h5>
                                    <p><a href="mailto:zehramehndiartist@gmail.com">zehramehndiartist@gmail.com</a></p>
                                </div>
                            </div>
                            <div className="contact-info-item">
                                <i className="fas fa-clock"></i>
                                <div>
                                    <h5>Working Hours</h5>
                                    <p>24 Hours (All days)</p>
                                    <p className="text-muted small">Appointments preferred</p>
                                </div>
                            </div>
                            <div className="social-links mt-4">
                                <h5 className="mb-3">Follow Me</h5>
                                <a href="https://wa.me/+919526837564" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-icon">
                                    <i className="fab fa-whatsapp"></i>
                                </a>
                                <a href="https://www.instagram.com/zehramehndiartistkochi" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon">
                                    <i className="fab fa-instagram"></i>
                                </a>
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon">
                                    <i className="fab fa-facebook"></i>
                                </a>
                                <a href="https://youtube.com/@ZehraMehndiArtist" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="social-icon">
                                    <i className="fab fa-youtube"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="contact-form-wrapper">
                            {isSubmitted ? (
                                <div className="alert alert-success">
                                    <i className="fas fa-check-circle me-2"></i>
                                    Thank you! Your appointment request has been received. I'll get back to you soon!
                                </div>
                            ) : (
                                <div onSubmit={handleSubmit}>
                                    <div className="mb-3">
                                        <label className="form-label">Your Name *</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Email Address *</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Phone Number *</label>
                                        <input
                                            type="tel"
                                            className="form-control"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            placeholder="+91 98765 43210"
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Service Type *</label>
                                        <select
                                            className="form-select"
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="" disabled>Select a service</option>
                                            <option value="bridal">Bridal Mehndi</option>
                                            <option value="arabic">Arabic Mehndi</option>
                                            <option value="indian">Indian Traditional</option>
                                            <option value="pakistani">Pakistani Style</option>
                                            <option value="western">Western Contemporary</option>
                                            <option value="party">Party & Events</option>
                                        </select>
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Preferred Date *</label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Additional Details</label>
                                        <textarea
                                            className="form-control"
                                            rows="4"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell me about your event, design preferences, or any special requests..."
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary w-100 btn-lg" onClick={handleSubmit}>
                                        <i className="fas fa-paper-plane me-2"></i>
                                        Book Appointment
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;