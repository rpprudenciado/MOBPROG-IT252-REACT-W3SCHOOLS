import React, { useState, useRef, forwardRef } from 'react';

const CustomInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      width: '100%',
      padding: '0.65rem 0.75rem',
      marginBottom: '0.85rem',
      borderRadius: '6px',
      border: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-surface)',
      color: 'var(--text-primary)',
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
      `Thank you, ${formData.name}! Your ${formData.inquiryType} message was recorded.`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginTop: '1.5rem',
        maxWidth: '540px',
        padding: '1.75rem',
        borderRadius: '8px',
        border: '1px solid var(--border-color)',
        borderTop: '3px solid var(--accent)',
        backgroundColor: 'var(--bg-surface)',
        color: 'var(--text-primary)',
      }}
    >
      <h3 style={{ marginBottom: '1rem' }}>Connect with Me (Makati / Hybrid)</h3>

      <button
        type="button"
        onClick={() => nameInputRef.current && nameInputRef.current.focus()}
        style={{ marginBottom: '0.85rem' }}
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

      <div style={{ marginBottom: '0.85rem' }}>
        <label htmlFor="inquiryType" style={{ marginRight: '0.5rem' }}>
          Purpose:
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={formData.inquiryType}
          onChange={handleChange}
          style={{
            padding: '0.5rem',
            borderRadius: '6px',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-primary)',
          }}
        >
          <option value="Internship">OJT / Internship Opportunity</option>
          <option value="Collab">APC Hackathon / Org Collab</option>
          <option value="Freelance">Cloud & Web Project</option>
        </select>
      </div>

      <div style={{ margin: '0.85rem 0' }}>
        <span>Preferred Reply: </span>
        <label style={{ marginLeft: '0.5rem' }}>
          <input
            type="radio"
            name="contactMethod"
            value="Email"
            checked={formData.contactMethod === 'Email'}
            onChange={handleChange}
          />{' '}
          Email
        </label>
        <label style={{ marginLeft: '1rem' }}>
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
          padding: '0.65rem 0.75rem',
          borderRadius: '6px',
          border: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-primary)',
        }}
      />

      <div style={{ margin: '0.85rem 0 1.15rem' }}>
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
