import{ArrowUpRight}from'lucide-react';
import{InnerHero,Intro,Ico,CTA}from'../components.jsx';
import{cases,clients,casePath}from'../data.js';

export default function CasesPage(){return <>
<InnerHero eyebrow="CORPORATE AND GOVERNMENTAL COUNSEL" title="Clientele & Briefs" image="/images/library.jpg"/>
<Intro label="TRUSTED BY INDUSTRY LEADERS" title="More than one thousand legal briefs handled across public and private sectors."><p>The firm reports serving more than 100 corporate clients and over 50 government institutions.</p></Intro>
<section className="client-list" data-stagger>{clients.map(([name,mark])=><div key={name}><div className="client-logo">{typeof mark==='string'?<img src={mark} alt="" loading="lazy"/>:<Ico as={mark}/>}</div><h3>{name}</h3></div>)}</section>
<section className="case-grid">{cases.map(c=><a href={casePath(c)} key={c.type}><div data-mask><img src={c.img} alt="" loading="lazy"/><span>{c.result}</span></div><p><c.icon aria-hidden="true"/>{c.type}</p><h2>{c.title}</h2><b>View Brief <ArrowUpRight/></b></a>)}</section>
<CTA/></>}
