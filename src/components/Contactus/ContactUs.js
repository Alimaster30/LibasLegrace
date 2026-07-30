import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import "./style.css";

const ContactUs = () => {
  const form = useRef();
  const [status, setStatus] = useState(null); // "success" | "error" | null
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    emailjs
      .sendForm("service_si5c81i", "template_e2xefpj", form.current, "ZLrQH3Wrpta8_jbEW")
      .then(
        () => {
          setStatus("success");
          e.target.reset();
        },
        () => {
          setStatus("error");
        }
      )
      .finally(() => setSending(false));
  };

  return (
    <div className="contact-page">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        Share your queries, feedback, or suggestions with the Libaslégrace team.
      </p>

      <div className="contact-layout">
        {/* Info Column */}
        <div className="contact-info">
          <div className="contact-info-block">
            <h3>Visit Us</h3>
            <p>Multan, Pakistan</p>
          </div>
          <div className="contact-info-block">
            <h3>Phone</h3>
            <p>0315-6151821</p>
          </div>
          <div className="contact-info-block">
            <h3>Email</h3>
            <p>thetahiraliofficial@gmail.com</p>
          </div>
        </div>

        {/* Form Column */}
        <form className="contact-form" ref={form} onSubmit={sendEmail}>
          <div className="contact-row">
            <div className="contact-field">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="contact-field">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div className="contact-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="6" placeholder="How can we help?" required></textarea>
          </div>
          <button type="submit" className="contact-btn" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
          {status === "success" && (
            <p className="contact-status contact-success">Message sent successfully! We'll get back to you soon.</p>
          )}
          {status === "error" && (
            <p className="contact-status contact-error">Something went wrong. Please try again or email us directly.</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
