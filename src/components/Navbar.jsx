import { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import BrandMark from './BrandMark';
import DownloadButton from './DownloadButton';
import { profile } from '../data/profile';
const links = [['Projects', 'projects'], ['Experience', 'experience'], ['About', 'about'], ['Play', 'play'], ['Contact', 'contact']];
export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const menuRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = e => { if (e.key === 'Escape') { setOpen(false); menuRef.current?.focus(); } };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  return <header className="site-header"><nav className="nav container" aria-label="Main navigation">
    <a className="wordmark" href="#hero" aria-label="Salman Faris home" onClick={() => setOpen(false)}><BrandMark /></a>
    <div id="navigation-links" className={`nav-links ${open ? 'is-open' : ''}`}>{links.map(([name, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</a>)}</div>
    <div className="nav-actions"><button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <FiSun /> : <FiMoon />}</button><DownloadButton className="nav-resume" href={profile.resume} label="Resume" /><button ref={menuRef} className="icon-button menu-toggle" aria-expanded={open} aria-controls="navigation-links" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button></div>
  </nav></header>;
}
