import { useRef, useState } from 'react';
import { FiCopy, FiSend, FiMapPin, FiPhone, FiGithub, FiCheck } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/profile';
import { sendContactMessage } from '../lib/contactDelivery';
export default function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const [copyStatus, setCopyStatus] = useState('');
  const [delivery, setDelivery] = useState({ status: 'idle', message: '' });
  const sendingRef = useRef(false);
  const update = e => {
    e.target.setCustomValidity('');
    setForm({ ...form, [e.target.name]: e.target.value });
    if (!sendingRef.current) setDelivery({ status: 'idle', message: '' });
  };
  const send = async e => {
    e.preventDefault();
    if (sendingRef.current) return;
    const element = e.currentTarget;
    for (const field of ['name', 'message']) {
      const input = element.elements.namedItem(field);
      input.setCustomValidity(input.value.trim() ? '' : `Please enter your ${field}.`);
    }
    if (!element.reportValidity()) return;
    sendingRef.current = true;
    setDelivery({ status: 'sending', message: 'Submitting your message...' });
    try {
      const result = await sendContactMessage({ ...form, website: element.elements.namedItem('_honey').value });
      if (result === 'activation-required') {
        setDelivery({ status: 'pending', message: 'The contact service is awaiting inbox verification. You can also email me directly using the address alongside this form.' });
      } else {
        setDelivery({ status: 'success', message: 'Message submitted. Thanks for reaching out!' });
        setForm({ name: '', subject: '', message: '' });
      }
    } catch (error) {
      setDelivery({ status: error.deliveryUncertain ? 'pending' : 'error', message: error.message });
    } finally {
      sendingRef.current = false;
    }
  };
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopyStatus('Email copied to clipboard.'); } catch { setCopyStatus(`Copy manually: ${profile.email}`); } };
  return <section id="contact" className="section container contact-section"><div className="contact-copy"><p className="eyebrow">LET’S CONNECT</p><h2>Have something<br />worth building<span>?</span></h2><p>I’m open to AI/ML engineering, backend development, and DevOps opportunities. If my work fits your team or your next idea, I’d love to hear about it.</p><div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="icon-button" onClick={copy} aria-label="Copy email address">{copyStatus.startsWith('Email copied') ? <FiCheck /> : <FiCopy />}</button></div><p className="copy-status" role="status">{copyStatus}</p><div className="contact-details"><span><FiMapPin /> {profile.location}</span><a href="tel:+918921301690"><FiPhone /> {profile.phone}</a></div><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn</a></div></div>
    <form className="contact-form" onSubmit={send} aria-busy={delivery.status === 'sending'}>
      <h3>Start a conversation</h3><p>Send me a message directly from here.</p>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={update} disabled={delivery.status === 'sending'} required placeholder="How should I address you?" maxLength={120} />
      <label htmlFor="contact-subject">Subject <span>(optional)</span></label>
      <input id="contact-subject" name="subject" value={form.subject} onChange={update} disabled={delivery.status === 'sending'} placeholder="An opportunity, a project, a hello..." maxLength={180} />
      <label htmlFor="contact-message">Your message</label>
      <textarea id="contact-message" name="message" rows={4} value={form.message} onChange={update} disabled={delivery.status === 'sending'} required placeholder="Tell me a little about what you have in mind." maxLength={2500} />
      <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="_honey" type="text" tabIndex={-1} autoComplete="off" /></div>
      <button className="btn-primary" type="submit" disabled={delivery.status === 'sending'}><FiSend /> {delivery.status === 'sending' ? 'Sending...' : 'Send message'}</button>
      <div className={`contact-feedback ${delivery.status}`} role={delivery.status === 'error' ? 'alert' : 'status'} aria-atomic="true">{delivery.message}</div>
      <small>Want a reply? Include your email address in your message.<br />Delivered via <a href="https://formsubmit.co/" target="_blank" rel="noreferrer">FormSubmit</a>.</small>
    </form>
  </section>;
}
