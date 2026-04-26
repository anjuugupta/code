import React, { useState } from 'react';
import './Contact.css';

const SOCIALS = [
  { label: 'Email',     value: 'alex@morgan.dev',            href: 'mailto:alex@morgan.dev' },
  { label: 'LinkedIn',  value: 'linkedin.com/in/alexmorgan', href: '#' },
  { label: 'GitHub',    value: 'github.com/alexmorgan',      href: '#' },
  { label: 'Twitter/X', value: '@alexmorgan',                href: '#' },
];

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', subject: '', message: '' });
  const [sent,   setSent]   = useState(false);
  const [errors, setErrors] = useState({});

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name    = 'Required';
    if (!form.email.trim())   errs.email   = 'Required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    if (!form.message.trim()) errs.message = 'Required';
    return errs;
  };

  const submit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSent(true);
  };

  if (sent) return (
    <div className="section contact--sent">
      <div className="contact__check">✓</div>
      <h2 className="display-sm">Message received.</h2>
      <p className="lead" style={{ marginTop: '0.75rem' }}>
        Thanks for reaching out. I'll be in touch within 1–2 business days.
      </p>
      <button
        className="btn btn-gold"
        style={{ marginTop: '2rem' }}
        onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }); setErrors({}); }}
      >
        <span>Send another</span>
      </button>
    </div>
  );

  return (
    <div className="section">
      <p className="eyebrow">Get In Touch</p>
      <h2 className="display-sm">Let's work together.</h2>
      <p className="lead" style={{ marginTop: '0.5rem' }}>
        Available for freelance projects, consulting, and full-time roles.
        Reach out and I'll respond promptly.
      </p>
      <hr className="divider" />

      <div className="contact__layout">
        <div className="contact__form">
          <div className="contact__row">
            <Field label="Name"  name="name"  value={form.name}  onChange={handle} placeholder="Your name"       error={errors.name} />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handle} placeholder="your@email.com" error={errors.email} />
          </div>
          <Field label="Subject" name="subject" value={form.subject} onChange={handle} placeholder="What's this about?" />
          <Field label="Message" name="message" as="textarea" rows={5} value={form.message} onChange={handle} placeholder="Tell me about your project..." error={errors.message} />
          <button type="button" className="btn btn-gold contact__submit" onClick={submit}>
            <span>Send Message →</span>
          </button>
        </div>

        <aside className="contact__aside">
          <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>Direct</p>
          {SOCIALS.map(s => (
            <a key={s.label} href={s.href} className="contact__social" target="_blank" rel="noopener noreferrer">
              <span className="contact__social-label">{s.label}</span>
              <span className="contact__social-value">{s.value}</span>
            </a>
          ))}
        </aside>
      </div>
    </div>
  );
}

function Field({ label, name, as = 'input', error, ...props }) {
  const Tag = as;
  return (
    <div className="field">
      <label className="field__label" htmlFor={name}>{label}</label>
      <Tag
        id={name}
        name={name}
        className={`field__input${error ? ' field__input--error' : ''}`}
        {...props}
      />
      {error && <span className="field__error">{error}</span>}
    </div>
  );
}