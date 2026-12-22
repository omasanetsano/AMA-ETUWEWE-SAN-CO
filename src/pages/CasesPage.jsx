import{ArrowUpRight}from'lucide-react';
import{InnerHero,Label,CTA,SharedFooter}from'../components.jsx';
import{cases,clients,casePath}from'../data.js';

export default function CasesPage(){return <><InnerHero eyebrow="CORPORATE AND GOVERNMENTAL COUNSEL" title="Clientele & Briefs" image="/images/library.jpg"/><section className="page-intro"><Label>TRUSTED BY INDUSTRY LEADERS</Label><h2>More than one thousand legal briefs handled across public and private sectors.</h2><p>The firm reports serving more than 100 corporate clients and over 50 government institutions.</p></section><section className="client-list">{clients.map((name,i)=><div key={name}><span>{String(i+1).padStart(2,'0')}</span><h3>{name}</h3></div>)}</section><section className="case-grid">{cases.map(c=><a href={casePath(c)} key={c.type}><div><img src={c.img} alt="Legal engagement"/><span>{c.result}</span></div><p>{c.type}</p><h2>{c.title}</h2><b>View Brief <ArrowUpRight/></b></a>)}</section><CTA/><SharedFooter/></>}
