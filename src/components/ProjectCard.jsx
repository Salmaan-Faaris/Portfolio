import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FiActivity, FiCpu, FiServer, FiCloud, FiCode, FiX, FiGithub, FiExternalLink } from 'react-icons/fi';
import useTilt from '../hooks/useTilt';
import ScreenshotCrop from './ScreenshotCrop';
import MediConnectPreview from './MediConnectPreview';
const labels = { ML: 'AI & research', DL: 'Deep learning', CV: 'Computer vision', Web: 'Web application', Backend: 'Backend engineering', DevOps: 'Infrastructure', Java: 'Java application' };
const icons = { ML: FiActivity, DL: FiCpu, CV: FiCpu, Web: FiCode, Backend: FiServer, DevOps: FiCloud, Java: FiCode };

function ProjectCard({ project, onClick, compact = false }) {
  const tiltRef = useTilt(4);
  const Icon = icons[project.category] || FiCode;
  const previewIndex = project.previewImageIndex || 0;
  return <article ref={tiltRef} className={`project-card ${compact ? 'compact' : ''} category-${project.category}`}>
    {!compact && <div className={`project-art ${project.coverImage ? 'has-cover' : project.previewKind === 'mediconnect' ? 'has-medi-preview' : project.images?.length ? 'has-preview' : ''}`} aria-hidden="true">{project.coverImage ? <img className="project-cover" src={project.coverImage} alt="" loading="lazy" decoding="async" width="720" height="360" /> : project.previewKind === 'mediconnect' ? <MediConnectPreview assets={project.previewAssets} /> : project.images?.[0] ? <div className="project-preview-frame"><div className="preview-caption"><span /> Document-aware resume review</div><ScreenshotCrop src={project.images[previewIndex]} crop={project.imageCrops?.[previewIndex]} /></div> : <><div className="art-grid" /><Icon /><span className="art-label">{project.id === 12 ? 'VOICE / LANGUAGE / STRUCTURE' : project.category === 'DevOps' ? 'HOST / CONNECT / OBSERVE' : project.category === 'Backend' ? 'API / DATA / DELIVERY' : 'DATA / MODEL / APPLICATION'}</span><span className="art-orbit" /></>}</div>}
    <div className="project-content"><div className="project-topline"><span className="project-category">{labels[project.category]}</span>{project.status?.startsWith('In progress') && <span className="in-progress">In progress</span>}</div><h3><button className="project-open" onClick={onClick}>{project.title}</button></h3><p>{project.shortDescription}</p><div className="tags">{project.techStack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-bottom"><span>{project.id === 12 ? 'Research · 2026–2027' : project.status}</span><div className="project-actions">{project.githubLink && <a className="project-source" href={project.githubLink} target="_blank" rel="noreferrer" aria-label={`GitHub source for ${project.title}`}><FiGithub /> GitHub</a>}<button className="text-button" onClick={onClick} aria-label={`View details for ${project.title}`}>View project <span aria-hidden="true">+</span></button></div></div></div>
  </article>;
}

function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, []);
  return createPortal(<dialog ref={ref} className="project-dialog" aria-labelledby="project-dialog-title" onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose(); } }}>
    <div className="dialog-heading"><span className="eyebrow">{labels[project.category]}</span><button className="icon-button" onClick={onClose} aria-label="Close project details" autoFocus><FiX /></button></div>
    <p className="dialog-context">{project.context} · {project.status}</p><h2 id="project-dialog-title">{project.title}</h2><p className="dialog-description">{project.fullDescription}</p>
    {project.steps?.length > 0 && <div className="project-flow" aria-label="Project workflow">{project.steps.map((step, i) => <span key={step}><small>{String(i + 1).padStart(2, '0')}</small>{step}</span>)}</div>}
    {project.images?.map((src, i) => <figure className="project-screenshot" key={src}><ScreenshotCrop src={src} crop={project.imageCrops?.[i]} alt={`${project.title}: ${project.imageCrops?.[i]?.caption || `application screenshot ${i + 1}`}`} /><figcaption>{project.imageCrops?.[i]?.caption || project.title}</figcaption></figure>)}
    {project.previewKind === 'mediconnect' && <figure className="project-screenshot medi-detail"><MediConnectPreview assets={project.previewAssets} /><figcaption>{project.previewCaption}</figcaption></figure>}
    {project.metrics?.length > 0 && <section className="result-panel"><h3>Reported evaluation</h3><dl>{project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl><p>{project.evaluationNote}</p></section>}
    {project.outcome && <div className="case-note"><h3>What I built & learned</h3><p>{project.outcome}</p></div>}
    {project.limitation && <div className="case-note"><h3>Scope & current limitations</h3><p>{project.limitation}</p></div>}
    <div className="tags dialog-tags">{project.techStack.map(tech => <span key={tech}>{tech}</span>)}</div>
    {project.sourceNote && <p className="source-note">{project.sourceNote}</p>}
    <div className="dialog-links">{project.githubLink && <a className="btn-outline" href={project.githubLink} target="_blank" rel="noreferrer"><FiGithub /> Source code</a>}{project.demoLink && <a className="btn-primary" href={project.demoLink} target="_blank" rel="noreferrer"><FiExternalLink /> Live demo</a>}</div>
    {project.references?.length > 0 && <section className="reference-section" aria-label="Project sources and references"><h3>Sources & references</h3><p>Project code and supporting resources. External models and documentation belong to their respective authors.</p><ul className="reference-list">{project.references.map(reference => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer"><span><strong>{reference.label}</strong><small>{reference.kind}</small></span><FiExternalLink aria-hidden="true" /></a></li>)}</ul></section>}
  </dialog>, document.body);
}
export { ProjectCard, ProjectModal };
