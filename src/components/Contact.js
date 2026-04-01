import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    const serviceID = 'default_service';
    const templateID = 'template_kubsvp8';
    const publicKey = '3cx53azpgqM0fdR1j';

    emailjs.sendForm(serviceID, templateID, formRef.current, publicKey)
      .then((result) => {
        setIsSending(false);
        alert('Message Sent Successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
        console.log('Message Sent:', result.text);
      }, (error) => {
        setIsSending(false);
        console.error('EmailJS Error:', error);
        alert('Failed to send message. Please try again.');
      });
  };

  const handleCopy = (value, field) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const contactItems = [
    { icon: 'fa-envelope', title: 'Email', value: 'kumaryesu2000@gmail.com', link: 'mailto:kumaryesu2000@gmail.com', copyable: true },
    { icon: 'fa-phone', title: 'Phone', value: '+91-799-597-6215', link: 'tel:+917995976215', copyable: true },
    { icon: 'fa-map-marker-alt', title: 'Location', value: 'Hyderabad, Telangana, India' },
  ];

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Get In Touch</h2>
          <p>Let's work together</p>
          <div className="section-divider"></div>
        </div>

        <div className="contact-grid">
          <div className="contact-info fade-in">
            {contactItems.map((item, index) => (
              <a
                key={index}
                href={item.link || '#!'}
                className="contact-card"
                target={item.link?.startsWith('http') ? '_blank' : undefined}
                rel={item.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="icon">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div className="info">
                  <h4>{item.title}</h4>
                  <p>{item.value}</p>
                </div>
                {item.copyable && (
                  <button
                    className="copy-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleCopy(item.value, item.title);
                    }}
                    title={`Copy ${item.title}`}
                  >
                    <i className={`fas ${copiedField === item.title ? 'fa-check' : 'fa-copy'}`}></i>
                  </button>
                )}
              </a>
            ))}
            <div className="contact-card available">
              <div className="icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="info">
                <h4>Availability</h4>
                <p>Available to Join Immediately</p>
              </div>
            </div>

            <a
              href="/Yesukumar-Full-Stack-Developer.pdf"
              className="btn-primary resume-download-btn"
              download
            >
              <i className="fas fa-file-pdf"></i> Download Resume (PDF)
            </a>

            <div className="contact-socials">
              <a href="https://github.com/yesukumar2000" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/yesukumarb" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <form ref={formRef} className="contact-form fade-in" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input id="contact-name" type="text" name="name" placeholder="e.g. John Doe" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Your Email</label>
              <input id="contact-email" type="email" name="email" placeholder="e.g. john@example.com" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" type="text" name="subject" placeholder="e.g. Job Opportunity" value={formData.subject} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" placeholder="Tell me about the opportunity or project..." value={formData.message} onChange={handleChange} required></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={isSending}>
              <i className={`fas ${isSending ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}></i>
              {isSending ? ' Sending...' : ' Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
