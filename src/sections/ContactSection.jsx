import './ContactSection.css'

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div>
        <h2>Let's make<br />it happen.</h2>
        <p>Tell me about your business and the website you have in mind.</p>
      </div>

      <div className="contact-actions">
        <a className="contact-whatsapp" href="https://wa.me/2349070081056?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer">
          <span>WHATSAPP MESSAGE</span>
          <strong>Send me a message</strong>
        </a>
        <a className="contact-call" href="tel:+2349070081056">
          <span>PHONE CALL</span>
          <strong>Call me directly</strong>
        </a>
      </div>
    </section>
  )
}

export default ContactSection
