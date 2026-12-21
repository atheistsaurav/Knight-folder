import { MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  const onSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted locally.");
  };

  return (
    <section id="contact" className="section container">
      <h2 className="section-title">CONTACT</h2>
      <div className="contact-grid">
        <div className="contact-info">
          <div><MapPin size="{18}"/> <span>Location: Studio Street, City</span></div>
          <div><Mail size="{18}"/> <span>Email: hello@example.com</span></div>
          <div><Phone size="{18}"/> <span>Call: +91 00000 00000</span></div>
        </div>
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="form-row">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
          </div>
          <input type="text" placeholder="Subject" required />
          <textarea rows="4" placeholder="Message" required />
          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}