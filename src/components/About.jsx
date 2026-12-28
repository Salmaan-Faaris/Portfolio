import { createElement } from 'react';
import { profile, schoolEducation } from '../data/profile';
import { FiCode, FiCpu, FiServer, FiCloud, FiBookOpen } from 'react-icons/fi';
const skills = [
  { title: 'AI & machine learning', Icon: FiCpu, description: 'Document extraction, model training, and language understanding.', tools: ['PyTorch', 'TensorFlow', 'scikit-learn', 'RoBERTa', 'NER', 'ASR', 'OCR', 'YOLOv5', 'OpenCV'] },
  { title: 'Backend & data', Icon: FiServer, description: 'APIs and data services that make models usable.', tools: ['FastAPI', 'Flask', 'REST APIs', 'Node.js', 'PostgreSQL', 'MySQL', 'MongoDB'] },
  { title: 'DevOps & cloud', Icon: FiCloud, description: 'Containerized applications, automation, and infrastructure.', tools: ['Docker', 'Docker Compose', 'GitHub Actions', 'GitLab CI/CD', 'Terraform', 'Linux', 'Nginx', 'AWS', 'GCP', 'OCI'] },
  { title: 'Languages & interfaces', Icon: FiCode, description: 'The foundations behind the systems and their interfaces.', tools: ['Python', 'SQL', 'JavaScript', 'C++', 'Java', 'React'] },
];
export default function About() {
  return <section id="about" className="section container"><div className="section-heading"><div><p className="eyebrow">THE TOOLKIT</p><h2>A practical mix.<br />A connected skill set<span>.</span></h2></div><p>My interests sit at the intersection of machine learning, backend engineering, and infrastructure.</p></div>
    <div className="skills-grid">{skills.map(({ title, Icon, description, tools }) => <article className="skill-card" key={title}>{createElement(Icon, { className: 'skill-icon' })}<h3>{title}</h3><p>{description}</p><div className="tags">{tools.map(tool => <span key={tool}>{tool}</span>)}</div></article>)}</div>
    <div className="education-panel"><div><p className="eyebrow"><FiBookOpen /> EDUCATION</p><h3>Integrated M.Sc. in Computer Science</h3><p className="education-specialism">Artificial Intelligence & Data Science</p><p>Cochin University of Science and Technology (CUSAT)</p><p className="education-coursework">Coursework: Machine Learning, Deep Learning, NLP, Computer Vision, Data Science, and Cloud Computing.</p></div><div className="education-summary"><span>2022 — {profile.graduation}</span><strong>8.10<span> / 10</span></strong><p>CGPA through 8th semester</p><span className="badge">Expected graduation · {profile.graduation}</span></div></div>
    <div className="school-education">{schoolEducation.map(education => <article className="school-card" key={education.title}><span className="school-icon" aria-hidden="true"><FiBookOpen /></span><div><p className="school-period">{education.period}</p><h3>{education.title}</h3><p className="school-name">{education.institution}</p><p className="school-detail">{education.detail}</p></div></article>)}</div>
    <div className="languages"><span>Languages I speak</span><p>English <small>Fluent</small></p><p>Malayalam <small>Native</small></p><p>Hindi <small>Intermediate</small></p></div>
  </section>;
}
