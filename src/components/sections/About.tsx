const stack=[
  ['Interfaces','React, TypeScript, Next.js, Vite, Tailwind CSS'],
  ['Services','Node.js, Express, Fastify, Python, REST APIs'],
  ['Data & AI','MongoDB, PostgreSQL, OCR, embeddings, retrieval, local models'],
  ['Delivery','Docker, Linux, GitHub Actions, Vitest, Playwright']
];
export default function About(){
  return <div className="background">
    <section className="wrap bio" id="about">
      <div><p className="eyebrow"><span className="dash"/>Experience</p><h2>8+ years in <br/>software<span>.</span></h2></div>
      <div className="roles">
        <div><small>June 2025 – Present</small><h3>ITCP BV</h3><b>Senior Full-Stack Engineer & Technical Project Lead</b>
          <p>Coordinated data centre delivery and built an internal platform for project teams. I own product implementation, deployment and ongoing improvements.</p>
        </div>
        <div><small>2018 – 2024</small><h3>GREM Capital</h3><b>Frontend Engineer to Team Lead</b>
          <p>Built marketplace and CRM features for real estate professionals. I later led a team of five developers, reviewed code and planned feature delivery.</p>
        </div>
      </div>
    </section>
    <section className="wrap bio" id="stack">
      <div><p className="eyebrow"><span className="dash"/>Stack</p><h2>Tools I use<span>.</span></h2></div>
      <dl>{stack.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  </div>
}
