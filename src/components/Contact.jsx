import { useState } from 'react';
import { FiCopy, FiMail, FiMapPin, FiPhone, FiGithub, FiCheck } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/profile';
export default function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const [copyStatus, setCopyStatus] = useState('');
  const compose = e => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Portfolio enquiry');
    const body = encodeURIComponent(`Hi Salman,\n\n${form.message}\n\nFrom ${form.name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email); setCopyStatus('Email copied to clipboard.'); } catch { setCopyStatus(`Copy manually: ${profile.email}`); } };
  return <section id="contact" className="section container contact-section"><div className="contact-copy"><p className="eyebrow">LET’S CONNECT</p><h2>Have something<br />worth building<span>?</span></h2><p>I’m open to AI/ML engineering, backend development, and DevOps opportunities. If my work fits your team or your next idea, I’d love to hear about it.</p><div className="contact-email"><a href={`mailto:${profile.email}`}>{profile.email}</a><button className="icon-button" onClick={copy} aria-label="Copy email address">{copyStatus.startsWith('Email copied') ? <FiCheck /> : <FiCopy />}</button></div><p className="copy-status" role="status">{copyStatus}</p><div className="contact-details"><span><FiMapPin /> {profile.location}</span><a href="tel:+918921301690"><FiPhone /> {profile.phone}</a></div><div className="social-links"><a href={profile.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn</a></div></div>
    <form className="contact-form" onSubmit={compose}><h3>Start a conversation</h3><p>This opens your email app with a draft. You review and send it there.</p><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="How should I address you?" maxLength={120} /><label htmlFor="contact-subject">Subject <span>(optional)</span></label><input id="contact-subject" name="subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="An opportunity, a project, a hello…" maxLength={180} /><label htmlFor="contact-message">Your message</label><textarea id="contact-message" name="message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required placeholder="Tell me a little about what you have in mind." maxLength={2500} /><button className="btn-primary" type="submit"><FiMail /> Compose email</button><small>No email app configured? Copy my address and use your preferred service.</small></form>
  </section>;
}
