import React, { useState, useEffect } from 'react';

const DEFAULT_EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/developerallianceteam@gmail.com';
const smsEndpoint = import.meta.env.VITE_SMS_WEBHOOK_URL || DEFAULT_EMAIL_ENDPOINT;
const isDefaultEmailEndpoint = smsEndpoint === DEFAULT_EMAIL_ENDPOINT;
const CONTACT_EMAIL = 'developerallianceteam@gmail.com';

const buildEmailContent = ({ name, email, phone, subject, message }) => {
  const clean = (value) => value?.trim() || 'N/A';
  const textMessage = `
Developer Alliance – New Inquiry

Full Name: ${clean(name)}
Email: ${clean(email)}
Phone: ${clean(phone)}
Subject: ${clean(subject)}

Message:
${clean(message)}
  `.trim();

  const htmlMessage = `
  <table width="100%" cellpadding="0" cellspacing="0" style="font-family: 'Segoe UI', Arial, sans-serif; background:#f3f4f6; padding:24px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:18px; overflow:hidden; box-shadow:0 20px 45px rgba(15,23,42,0.12); border:1px solid #e5e7eb;">
          <tr>
            <td style="background:linear-gradient(135deg,#111827,#6366f1); padding:32px 32px 24px; color:#f9fafb;">
              <div style="font-size:13px; letter-spacing:0.1em; text-transform:uppercase; opacity:0.8;">New client request</div>
              <div style="font-size:28px; font-weight:700; margin-top:8px;">${clean(subject)}</div>
              <div style="margin-top:6px; font-size:15px; opacity:0.9;">Sent via Developer Alliance contact form</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate; border-spacing:0 12px;">
                <tr>
                  <td width="35%" style="font-size:13px; text-transform:uppercase; letter-spacing:0.08em; color:#6b7280;">Full Name</td>
                  <td style="font-size:16px; color:#111827; font-weight:600;">${clean(name)}</td>
                </tr>
                <tr>
                  <td style="font-size:13px; text-transform:uppercase; letter-spacing:0.08em; color:#6b7280;">Email</td>
                  <td style="font-size:16px; color:#3b82f6;">
                    <a href="mailto:${clean(email)}" style="color:#2563eb; text-decoration:none;">${clean(email)}</a>
                  </td>
                </tr>
                <tr>
                  <td style="font-size:13px; text-transform:uppercase; letter-spacing:0.08em; color:#6b7280;">Phone</td>
                  <td style="font-size:16px; color:#111827;">
                    <a href="tel:${clean(phone)}" style="color:#111827; text-decoration:none;">${clean(phone)}</a>
                  </td>
                </tr>
              </table>

              <div style="margin-top:28px; background:#f9fafb; border:1px solid #e5e7eb; border-radius:16px; padding:20px;">
                <div style="font-size:13px; text-transform:uppercase; letter-spacing:0.1em; color:#6b7280; margin-bottom:10px;">Message</div>
                <div style="font-size:16px; line-height:1.7; color:#111827; white-space:pre-line;">
                  ${clean(message)}
                </div>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background:#f9fafb; padding:20px 32px; color:#6b7280; font-size:13px;">
              Sent automatically from developeralliance.com · Reply directly to get in touch.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
  `.trim();

  return {
    subject: `New Inquiry · ${clean(name)} · ${clean(subject)}`,
    text: textMessage,
    html: htmlMessage
  };
};

const buildFormSubmitPayload = (formValues, emailContent) => {
  const payload = new FormData();
  payload.append('Full Name', formValues.name);
  payload.append('Email', formValues.email);
  payload.append('Phone', formValues.phone);
  payload.append('Subject', formValues.subject);
  payload.append('Message', formValues.message);
  payload.append('_captcha', 'false');
  payload.append('_subject', emailContent.subject);
  payload.append('_template', 'table');
  payload.append('htmlContent', emailContent.html);
  payload.append('textContent', emailContent.text);
  return payload;
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [feedbackModal, setFeedbackModal] = useState({
    open: false,
    type: 'success',
    title: '',
    message: '',
    details: ''
  });

  useEffect(() => {
    if (feedbackModal.open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [feedbackModal.open]);

  const openFeedbackModal = (type, title, message, details) => {
    setFeedbackModal({
      open: true,
      type,
      title,
      message,
      details
    });
  };

  const closeFeedbackModal = () => {
    setFeedbackModal((prev) => ({ ...prev, open: false }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required so we can follow up via SMS.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message cannot be empty.';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Please provide at least 20 characters so we can help better.';
    }

    return newErrors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));
    setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please correct the highlighted fields and try again.' });
      setIsSubmitting(false);
      return;
    }

    setErrors({});
    setStatus({ type: 'info', message: 'Sending your message...' });

    try {
      if (!smsEndpoint) {
        throw new Error('SMS endpoint is not configured. Please add VITE_SMS_WEBHOOK_URL to your environment.');
      }

      const emailContent = buildEmailContent(formData);

      const requestConfig = {
        method: 'POST'
      };

      if (isDefaultEmailEndpoint) {
        requestConfig.body = buildFormSubmitPayload(formData, emailContent);
        requestConfig.headers = {
          Accept: 'application/json'
        };
      } else {
        requestConfig.headers = {
          'Content-Type': 'application/json'
        };
        requestConfig.body = JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          source: 'developer-alliance-site',
          recipientEmail: CONTACT_EMAIL,
          subjectLine: emailContent.subject,
          htmlContent: emailContent.html,
          textContent: emailContent.text,
          _subject: emailContent.subject
        });
      }

      const response = await fetch(smsEndpoint, requestConfig);

      if (!response.ok) {
        const errorPayload = await response.json().catch(() => ({}));
        throw new Error(errorPayload?.message || `SMS service returned ${response.status}`);
      }

      const responseBody = await response.json().catch(() => ({}));

      if (responseBody?.success === false) {
        throw new Error(responseBody?.message || 'SMS gateway reported a failure.');
      }

      setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
      openFeedbackModal(
        'success',
        'Message sent 🚀',
        'We received your request.',
        'Our team will reach back via phone or email shortly.'
      );
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      const errorMessage = error.message || 'Something went wrong while sending your message. Please try again.';
      setStatus({ type: 'error', message: errorMessage });
      openFeedbackModal(
        'error',
        'Message not sent',
        errorMessage,
        'Please verify your connection or try again later.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      details: ["info@developeralliance.rw", "developerolivier0@gmail.om"]
    },
    {
      icon: "📱", 
      title: "Phone",
      details: ["0739617425", "+250 728 987 654"]
    },
    {
      icon: "📍",
      title: "Address",
      details: ["Kigali, Rwanda", "KN 123 St, Kiyovu"]
    },
    {
      icon: "🕐",
      title: "Business Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 2:00 PM"]
    }
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-heading">
          <h2>Get In Touch</h2>
          <p>Ready to start your next project? We'd love to hear from you.</p>
        </div>

        <div className="contact-content">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card">
                <div className="contact-icon">{info.icon}</div>
                <h4>{info.title}</h4>
                {info.details.map((detail, idx) => (
                  <p key={idx}>{detail}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {status.message && (
                <div
                  className={`form-status form-status--${status.type}`}
                  role={status.type === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                >
                  {status.message}
                </div>
              )}
              <div className="form-row">
                <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="John Doe"
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <span id="name-error" className="form-error">{errors.name}</span>}
                </div>
                <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john@example.com"
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <span id="email-error" className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+250 788 123 456"
                    required
                    aria-invalid={errors.phone ? 'true' : undefined}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && <span id="phone-error" className="form-error">{errors.phone}</span>}
                </div>
                <div className={`form-group ${errors.subject ? 'has-error' : ''}`}>
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    placeholder="Project Inquiry"
                    aria-invalid={errors.subject ? 'true' : undefined}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && <span id="subject-error" className="form-error">{errors.subject}</span>}
                </div>
              </div>

              <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  placeholder="Tell us about your project..."
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                ></textarea>
                {errors.message && <span id="message-error" className="form-error">{errors.message}</span>}
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {feedbackModal.open && (
        <div
          className="contact-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          aria-describedby="contact-modal-message"
        >
          <div className={`contact-modal contact-modal--${feedbackModal.type}`}>
            <div className="contact-modal-icon">
              {feedbackModal.type === 'success' ? '✨' : '⚠️'}
            </div>
            <h3 id="contact-modal-title">{feedbackModal.title}</h3>
            <p id="contact-modal-message">{feedbackModal.message}</p>
            {feedbackModal.details && <p className="contact-modal-details">{feedbackModal.details}</p>}
            <button type="button" className="btn-primary contact-modal-btn" onClick={closeFeedbackModal}>
              Continue
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
