import{ArrowUpRight}from'lucide-react';
import{InnerHero,Intro,Heading,Label,Ico,CTA,SharedFooter}from'../components.jsx';
import{attorneys,partners,departmentPath}from'../data.js';

export default function AttorneysPage(){return <>
<InnerHero eyebrow="EXPERIENCE WITH A PERSONAL COMMITMENT" title="Our Attorneys" image="/images/ama-etuwewe-principal-hd.jpg" position="50% 5%"/>
<Intro label="TRUSTED REPRESENTATION" title="A focused team with the judgment to guide complex matters."><p>The firm is structured around Commercial Law, Constitutional Law and Civil Litigation departments, each headed by a seasoned solicitor.</p></Intro>
<section className="partner-portraits">{partners.map(p=><article key={p.name}><div data-mask><img src={p.img} alt={`${p.name}, ${p.role}`}/></div><p>{p.role}</p><h2>{p.name}</h2></article>)}</section>
<section className="departments"><header><Label>OUR DEPARTMENTS</Label><Heading>Three departments, one standard.</Heading></header><div className="tiles tiles-3" data-stagger>{attorneys.map(a=><a className="tile" href={departmentPath(a.name)} key={a.name}><Ico as={a.icon}/><h3>{a.name}</h3><p>{a.role}</p><b>Learn More <ArrowUpRight/></b></a>)}</div></section>
<CTA/><SharedFooter/></>}
