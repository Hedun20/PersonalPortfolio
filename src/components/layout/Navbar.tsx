import { useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { links } from '../../data/contact';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="nav-shell" onKeyDown={event => {
      if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap header-inner">
        <a href="#home" className="brand" onClick={()=>setOpen(false)}>
          <img width="38" height="38" src="/favicon.svg" alt="" />Tymur Abbasov
        </a>
        <button ref={toggle} className="menu-toggle" aria-controls="primary" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <nav id="primary" aria-label="Main" data-open={open} onClick={()=>setOpen(false)}>
          <a href="#projects">Work</a><a href="#about">Experience</a>
          <a href="#stack">Stack</a><a href="#contact">Contact</a>
          <a className="nav-github" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
    </header>
  );
}
