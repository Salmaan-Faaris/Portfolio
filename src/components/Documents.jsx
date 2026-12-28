import { FiFileText, FiExternalLink } from 'react-icons/fi';
import DownloadButton from './DownloadButton';
import documents from '../data/documents.json';
export default function Documents() {
  return <section id="documents" className="documents container" aria-label="Resume and supporting documents"><div><FiFileText className="document-icon" /><div><h2>The details, in a document.</h2><p>Resume and internship certificate, ready to read or download.</p></div></div><div className="document-links">{documents.map(doc => <div key={doc.id}><a href={doc.file} target="_blank" rel="noreferrer">{doc.type === 'resume' ? 'View resume' : 'Internship certificate'} <FiExternalLink /></a><DownloadButton className="document-download" href={doc.file} label={doc.type === 'resume' ? 'Download resume PDF' : 'Download certificate'} filename={doc.type === 'resume' ? 'Salman_Faris_N_Resume.pdf' : 'Salman_Faris_Internship_Certificate.pdf'} /></div>)}</div></section>;
}
