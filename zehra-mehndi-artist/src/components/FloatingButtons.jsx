const FloatingButtons = () => {
  const phoneNumber = '+919526837564';
  const whatsappMessage = encodeURIComponent(
    'Hello Zehra! I would like to book an appointment for mehndi service. Please let me know your availability.'
  );

  return (
    <div className="floating-buttons">
      <a
        href={`tel:${phoneNumber}`}
        className="floating-btn phone-btn"
        aria-label="Call now"
        title="Call now"
      >
        <i className="fas fa-phone"></i>
      </a>
      <a
        href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn whatsapp-btn"
        aria-label="WhatsApp"
        title="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </div>
  );
};

export default FloatingButtons;