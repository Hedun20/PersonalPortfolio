import { links } from '../../data/contact';

export default function Contact() {
  return <footer id="contact">
    <div className="wrap">
      <p className="eyebrow"><span className="dash"/>Contact</p>
      <h2>Let’s work together<span>.</span></h2>
      <p className="lead">I’m open to senior engineering roles and long-term projects. Tell me about your team and the problem you’re solving.</p>
      <div className="actions">
        <a className="primary" href={links.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn</a>
        <a className="secondary" href={links.github} target="_blank" rel="noreferrer">View GitHub</a>
      </div>
      <div className="end"><span>Tymur Abbasov · Germany</span><a href="#home">Back to top</a></div>
    </div>
  </footer>
}
