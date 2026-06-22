import React, { useState } from 'react';
import styles from './ContactForm.module.css';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields.');
      return;
    }
    // TODO: Implement backend submission handling
    console.log('Form submitted:', { name, email, subject, message });
  };

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit}>
      <label>Name:</label>
      <input type='text' value={name} onChange={(e) => setName(e.target.value)} required />
      <label>Email:</label>
      <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label>Subject:</label>
      <input type='text' value={subject} onChange={(e) => setSubject(e.target.value)} required />
      <label>Message:</label>
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} required />
      <button type='submit'>Submit</button>
    </form>
  );
};

export default ContactForm;