import { FiGithub, FiMapPin } from 'react-icons/fi';
import DownloadButton from './DownloadButton';
import { FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/profile';
export default function Hero() {
  return <section id="hero" className="hero container">
    <div className="hero-copy"><p className="availability"><span /> Open to AI/ML, backend & DevOps roles</p><p className="hero-intro">Hi, I’m Salman Faris.</p>
      <h1>From intelligent<br />models to<br /><span className="gradient-text">working systems.</span></h1>
      <p className="hero-description">I build AI pipelines, backend APIs, and the infrastructure that brings them together. Final-year AI & Data Science student at CUSAT, currently an AI Intern at Aonz.ai.</p>
      <div className="hero-actions"><a className="btn-primary" href="#projects">Explore my work</a><DownloadButton href={profile.resume} /></div>
      <div className="hero-meta"><span><FiMapPin /> Kochi, India</span><span>Graduating {profile.graduation}</span><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a></div>
    </div>
    <div className="hero-visual" aria-label="My focus: AI models, backend services, and cloud infrastructure"><div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="system-card"><div className="system-toolbar"><div className="window-dots"><i /><i /><i /></div><span>the way I build</span><span className="mono">SF</span></div>
        <div className="system-body"><p className="code-comment">// connecting the pieces</p>
          <div className="system-node"><span className="node-icon violet">AI</span><div><strong>Understand the data</strong><small>OCR · NLP · Computer vision</small></div><span className="node-index">01</span></div>
          <div className="system-connector"><span /> model inference</div>
          <div className="system-node"><span className="node-icon cyan">{'{ }'}</span><div><strong>Build the service</strong><small>FastAPI · Flask · PostgreSQL</small></div><span className="node-index">02</span></div>
          <div className="system-connector"><span /> containerized delivery</div>
          <div className="system-node"><span className="node-icon mint">☁</span><div><strong>Make it run</strong><small>Docker · CI/CD · Cloud</small></div><span className="node-index">03</span></div>
          <div className="system-footer"><span className="status-dot" /> Learn. Build. Deploy. Improve.</div>
        </div></div><div className="floating-label"><span className="small-symbol">✦</span> Curious by nature. Practical by approach.</div>
    </div>
    <div className="hero-strip"><span>AI / ML ENGINEERING</span><span>BACKEND DEVELOPMENT</span><span>DEVOPS & CLOUD</span></div>
  </section>;
}
