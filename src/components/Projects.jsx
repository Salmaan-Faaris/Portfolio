import { useState } from 'react';
import { FiFilter } from 'react-icons/fi';
import { FiGithub } from 'react-icons/fi';
import { profile } from '../data/profile';
import { ProjectCard, ProjectModal } from './ProjectCard';
import projects from '../data/projects.json';
const filters = [['All', 'All work'], ['AI', 'AI & research'], ['Backend', 'Backend'], ['DevOps', 'Infrastructure'], ['Web', 'Web apps']];
export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const matches = p => filter === 'All' || (filter === 'AI' ? ['ML', 'DL', 'CV'].includes(p.category) : p.category === filter);
  const featured = projects.filter(p => p.featured && matches(p));
  const other = projects.filter(p => !p.featured && matches(p));
  return <section id="projects" className="section container">
    <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Built to learn.<br />Built to solve<span>.</span></h2></div><p>Research experiments, backend services, and hands-on infrastructure. Here’s what I’ve been working on.</p></div>
    <div className="project-filters" role="group" aria-label="Filter projects"><FiFilter aria-hidden="true" />{filters.map(([value, label]) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</div>
    <p className="sr-only" aria-live="polite">{featured.length} selected projects and {other.length} other projects</p>
    <div className="project-grid">{featured.map(project => <ProjectCard key={project.id} project={project} onClick={() => setSelected(project)} />)}</div>
    {other.length > 0 && <details className="other-projects" key={filter} open><summary>More experiments & earlier work <span>{other.length} projects</span></summary><div className="project-grid compact-grid">{other.map(project => <ProjectCard key={project.id} project={project} onClick={() => setSelected(project)} compact />)}</div></details>}
    <div className="github-collection"><span>More labs, experiments, and open-source work live on GitHub.</span><a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer"><FiGithub /> Browse all repositories</a></div>
    {selected && <ProjectModal key={selected.id} project={selected} onClose={() => setSelected(null)} />}
  </section>;
}
