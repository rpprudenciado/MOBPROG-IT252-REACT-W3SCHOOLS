import React, { useState, useRef, forwardRef } from 'react';

const CustomInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '8px',
      marginBottom: '10px',
      borderRadius: '4px',
      border: '1px solid var(--card-border)',
      backgroundColor: 'var(--input-bg)',
      color: 'var(--card-text)',
    }}
  />
));

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    inquiryType: 'Internship',
    message: '',
    subscribe: false,
    contactMethod: 'Email',
  });

  const nameInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you, ${formData.name}! Your ${formData.inquiryType} message was sent.`
    );
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '2rem', maxWidth: '500px' }}>
      <h3 style={{ marginBottom: '12px' }}>Connect with Me (Makati / Hybrid)</h3>

      <button
        type="button"
        onClick={() => nameInputRef.current && nameInputRef.current.focus()}
        style={{ marginBottom: '10px' }}
      >
        Focus Name Input
      </button>

      <CustomInput
        ref={nameInputRef}
        type="text"
        name="name"
        placeholder="Recruiter / Classmate Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label htmlFor="inquiryType">Purpose: </label>
      <select
        id="inquiryType"
        name="inquiryType"
        value={formData.inquiryType}
        onChange={handleChange}
        style={{
          padding: '6px',
          borderRadius: '4px',
          border: '1px solid var(--card-border)',
          backgroundColor: 'var(--input-bg)',
          color: 'var(--card-text)',
        }}
      >
        <option value="Internship">OJT / Internship Opportunity</option>
        <option value="Collab">APC Hackathon / Org Collab</option>
        <option value="Freelance">Freelance Web Project</option>
      </select>

      <div style={{ margin: '10px 0' }}>
        <span>Preferred Reply: </span>
        <label>
          <input
            type="radio"
            name="contactMethod"
            value="Email"
            checked={formData.contactMethod === 'Email'}
            onChange={handleChange}
          />{' '}
          Email
        </label>
        <label style={{ marginLeft: '10px' }}>
          <input
            type="radio"
            name="contactMethod"
            value="LinkedIn"
            checked={formData.contactMethod === 'LinkedIn'}
            onChange={handleChange}
          />{' '}
          LinkedIn
        </label>
      </div>

      <textarea
        name="message"
        rows="4"
        placeholder="Write your message here..."
        value={formData.message}
        onChange={handleChange}
        style={{
          width: '100%',
          padding: '8px',
          borderRadius: '4px',
          border: '1px solid var(--card-border)',
          backgroundColor: 'var(--input-bg)',
          color: 'var(--card-text)',
        }}
      />

      <div style={{ margin: '10px 0' }}>
        <label>
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
          />{' '}
          Send me a copy of your APC Resume (PDF)
        </label>
      </div>

      <button type="submit">Send Message</button>
    </form>
  );
};

export default ContactForm;
