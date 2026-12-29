import { useEffect, useRef, useState } from 'react';
import { Pause, Play, MapPin } from 'lucide-react';
import { drawKnot } from '../three/knot';

function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused,setPaused] = useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
  const angle = useRef(0);
  useEffect(()=>{
    const canvas=ref.current;
    if(!canvas) return;
    return drawKnot(canvas, angle, paused);
  },[paused]);
  return <div className="art">
    <canvas ref={ref} aria-hidden="true"/>
    <button className="motion" onClick={()=>setPaused(!paused)} aria-label={paused?'Play animation':'Pause animation'}>
      {paused ? <Play size={16}/> : <Pause size={16}/>}
    </button>
  </div>
}

export default function Hero() {
  return <section id="home" className="hero wrap" aria-labelledby="name">
    <div className="intro">
      <p className="eyebrow"><span className="dash"/>Senior Full-Stack Engineer</p>
      <h1 id="name">Tymur<br/>Abbasov<span>.</span></h1>
      <p className="lead">I build software for the teams behind complex projects, from a production CRM to a private AI assistant for documents.</p>
      <div className="actions"><a href="#projects" className="primary">Explore my work</a><a href="#contact" className="secondary">Get in touch</a></div>
      <p className="location"><MapPin size={16} aria-hidden="true"/><b>Wiesbaden, Germany</b><span/><b>Open to remote roles</b></p>
    </div>
    <Sculpture/>
  </section>;
}
