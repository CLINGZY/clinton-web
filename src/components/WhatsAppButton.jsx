import './WhatsAppButton.css'

function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/2349070081056?text=Hi%2C%20I%20found%20your%20website%20and%20I%27d%20like%20to%20discuss%20a%20website%20for%20my%20business."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message me on WhatsApp about a website"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3.2A12.4 12.4 0 0 0 5.4 22l-1.6 6 6.2-1.6A12.4 12.4 0 1 0 16 3.2Zm0 22.3a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A9.9 9.9 0 1 1 16 25.5Zm5.5-7.4c-.3-.1-1.7-.8-2-1s-.5-.1-.7.2-.8 1-1 1.1-.4.2-.7 0a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.7 5.8 5.1c.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/>
      </svg>
      <span>Thinking about a website? Let's talk.</span>
    </a>
  )
}

export default WhatsAppButton

