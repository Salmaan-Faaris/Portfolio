import { FiBriefcase, FiMapPin, FiExternalLink } from 'react-icons/fi';
import { experience } from '../data/profile';
export default function Experience() {
  return <section id="experience" className="section section-tinted"><div className="container"><div className="section-heading"><div><p className="eyebrow">IN PRACTICE</p><h2>Experience that<br />connects the dots<span>.</span></h2></div><p>Working with real documents, models, APIs, and deployment environments.</p></div>
    <div className="timeline">{experience.map(job => <article className="experience-entry" key={job.company}><div className="experience-date"><span className="timeline-point"><FiBriefcase /></span><p>{job.period}</p><span><FiMapPin /> {job.location}</span></div><div className="experience-content"><div className="experience-title"><div><h3>{job.company}</h3><p className="role">{job.role}</p></div>{job.current && <span className="badge current">Current role</span>}</div><p>{job.intro}</p><ul>{job.contributions.map(item => <li key={item}>{item}</li>)}</ul><div className="tags">{job.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><div className="experience-references">{job.references.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}<FiExternalLink /></a>)}</div></div></article>)}</div>
  </div></section>;
}
