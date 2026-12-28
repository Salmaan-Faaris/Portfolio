import { profile } from '../data/profile';
import BrandMark from './BrandMark';
export default function Footer() {
  return <footer className="footer container"><a className="wordmark" href="#hero" aria-label="Back to top"><BrandMark /></a><p>© {new Date().getFullYear()} {profile.name}. Built with curiosity & React. <a href="https://github.com/Salmaan-Faaris/Portfolio" target="_blank" rel="noreferrer">View source</a></p><a href="#hero">Back to top</a></footer>;
}
