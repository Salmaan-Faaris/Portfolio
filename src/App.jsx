import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import About from './components/About';
import Achievements from './components/Achievements';
import Documents from './components/Documents';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AmbientBackground from './components/AmbientBackground';
import useScrollFlow from './hooks/useScrollFlow';
import MiniGame from './components/MiniGame';

export default function App() {
  useScrollFlow();
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); }
    catch { return 'dark'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0d16' : '#f5f6fb');
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme works without storage. */ }
  }, [theme]);
  return <>
    <AmbientBackground />
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
    <main id="main"><Hero /><Projects /><Experience /><About /><Achievements /><Documents /><MiniGame /><Contact /></main>
    <Footer />
  </>;
}
