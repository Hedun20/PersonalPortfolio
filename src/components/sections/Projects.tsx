import { useState } from 'react';
import { FileText, GitCompare, Check } from 'lucide-react';

const stages = [
  {tab:'Quotation',id:'Q-042',state:'Accepted',desc:'Quoted work',info:'The project team agrees on quantities and prices.'},
  {tab:'Order',id:'PO-042',state:'Approved',desc:'Ordered work',info:'The approved order links back to the quotation.'},
  {tab:'Invoice',id:'INV-042',state:'Draft',desc:'Billed work',info:'Finance can trace the draft back to the order before sending it.'},
];

function Workflow(){
  const [selected, setSelected]=useState(0);
  const stage=stages[selected];
  return <div className="demo crm" aria-label="Illustrative CRM workflow">
    <div className="demo-bar"><FileText size={18}/>Project Atlas <small>Sample data</small></div>
    <div className="seg" role="group" aria-label="Choose a document">
      {stages.map((s,i)=><button key={s.id} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{s.tab}</button>)}
    </div>
    <div aria-live="polite">
      <div className="doc-title"><b>{stage.id}</b><span>{stage.state}</span></div>
      <div className="doc-line"><span>{stage.desc}</span><b>€ 2,400.00</b></div>
      <div className="doc-line"><span>Reference</span>{selected===0?'Atlas':stages[selected-1].id}</div>
      <p>{stage.info}</p>
    </div>
  </div>
}

function Comparison(){
  const [changes,setChanges]=useState(true);
  return <div className="demo ai" aria-label="Illustrative version comparison">
    <div className="demo-bar"><GitCompare size={18}/>Service agreement <small>Sample data</small></div>
    <div className="seg" role="group" aria-label="Choose a version">
      <button aria-pressed={!changes} onClick={()=>setChanges(false)}>Original</button>
      <button aria-pressed={changes} onClick={()=>setChanges(true)}>Compare versions</button>
    </div>
    <div aria-live="polite">
      <div className="doc-title"><b>{changes?'Two changes':'Version 1'}</b><span>{changes?'Review':'Source'}</span></div>
      <div className="doc-line"><span>Fee</span><div>{changes?<><del>€ 2,400</del> <ins>€ 2,650</ins></>:'€ 2,400'}</div></div>
      <div className="doc-line"><span>Payment term</span><div>{changes?<><del>30 days</del> <ins>14 days</ins></>:'30 days'}</div></div>
      <p>{changes?'The reviewer can check both changes against the original before drafting a response.':'The first version sets a fee of € 2,400 with payment due within 30 days.'}</p>
    </div>
  </div>;
}

export default function Projects(){
  return <section id="projects" className="work wrap" aria-labelledby="work-title">
    <p className="eyebrow"><span className="dash"/>Selected work</p>
    <h2 id="work-title">Systems I’ve built<span>.</span></h2>
    <article>
      <div className="copy">
        <p className="status"><Check size={16}/> In production · ITCP BV</p>
        <h3>ITCP CRM</h3>
        <p>I coordinated contractors on data centre projects before building the software our teams use to manage them. As the sole developer, I brought the CRM from a blank repository to production in six months.</p>
        <p>More than 20 modules cover project work, purchasing and finance. I designed the data model, role-based access and document flows.</p>
        <ul>{['React','TypeScript','Node.js','MongoDB'].map(x=><li key={x}>{x}</li>)}</ul>
      </div>
      <Workflow/>
    </article>
    <article>
      <div className="copy">
        <p className="status">Personal project · In development</p>
        <h3>THAI / Bright Mind</h3>
        <p>When a contract changes, a reviewer needs to find the exact clause behind each difference. I’m building a private document assistant that connects answers to the source files.</p>
        <p>The system combines OCR, retrieval and local language models. People can edit a draft and review its attachment before approving delivery.</p>
        <ul>{['Python','TypeScript','PostgreSQL','Local LLMs'].map(x=><li key={x}>{x}</li>)}</ul>
      </div>
      <Comparison/>
    </article>
    <p className="disclaimer">Both interactive examples use fictional data. They illustrate the workflows without connecting to client systems.</p>
  </section>
}
