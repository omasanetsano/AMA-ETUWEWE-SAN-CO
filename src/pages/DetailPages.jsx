import{ArrowUpRight}from'lucide-react';
import{CheckCircle,Info,Phone,Clock}from'@phosphor-icons/react';
import{InnerHero,Heading,Label,Ico,CTA,SharedFooter}from'../components.jsx';
import{allPractices,practicePath,slugify}from'../data.js';
import{practiceDetails,departmentDetails,caseDetails,articles}from'../details.js';

const iconFor=name=>allPractices.find(p=>p[0]===name)[1];

// Main copy on the left; a card on the right stays in view while reading.
function DetailLayout({eyebrow,title,image,icon,label,lead,aside,children}){return <><InnerHero eyebrow={eyebrow} title={title} image={image} icon={icon}/><article className="detail-copy"><div><Label>{label}</Label><Heading>{lead}</Heading>{children}</div><aside data-rise>{aside}<div className="detail-contact"><h3>Discuss your matter</h3><p><Clock aria-hidden="true"/>Monday to Friday, 8:00 AM to 6:00 PM</p><p><Phone aria-hidden="true"/><a href="tel:+2348033136059">0803 313 6059</a></p><a className="btn" href="/contact">Request a Consultation <ArrowUpRight/></a></div></aside></article><CTA/><SharedFooter/></>}

function RelatedPractices({names}){return <><h3>Related practice areas</h3><div className="tiles tiles-2" data-stagger>{names.map(n=><a className="tile tile-row" href={practicePath(n)} key={n}><Ico as={iconFor(n)}/><h4>{n}</h4><ArrowUpRight/></a>)}</div></>}

export function PracticeDetail({practice:[name,Icon,text]}){
 const d=practiceDetails[name],others=allPractices.filter(p=>p[0]!==name).slice(0,5);
 return <DetailLayout eyebrow="PRACTICE AREA" title={name} icon={Icon} label="HOW WE ADVISE" lead={d.lead} aside={<nav className="detail-nav" aria-label="Other practice areas"><h3>Other practice areas</h3>{others.map(([n,I])=><a href={practicePath(n)} key={n}><I aria-hidden="true"/>{n}</a>)}<a href="/practice-areas">All practice areas <ArrowUpRight/></a></nav>}><p>{text}</p><p>{d.body}</p><h3>How we can help</h3><ul className="tiles tiles-2" data-stagger>{d.services.map(s=><li className="tile tile-row" key={s}><Ico as={CheckCircle}/><h4>{s}</h4></li>)}</ul></DetailLayout>
}

export function DepartmentDetail({department}){
 const d=departmentDetails[department.name];
 return <DetailLayout eyebrow="OUR DEPARTMENTS" title={department.name} icon={department.icon} image="/images/counsel.jpg" label="DEPARTMENT" lead={d.lead}><p>{d.body}</p><p>Areas covered: {department.role}.</p><RelatedPractices names={d.related}/></DetailLayout>
}

export function CaseDetail({item}){
 const d=caseDetails[item.type];
 return <DetailLayout eyebrow={item.result} title={item.type.toLowerCase().replace(/^./,c=>c.toUpperCase())} icon={item.icon} image={item.img} label="SELECTED BRIEF" lead={item.title}><p>{d.body}</p><RelatedPractices names={d.related}/></DetailLayout>
}

export function ArticlePage({post}){
 const d=articles[post.title];
 return <DetailLayout eyebrow={`${post.date} · ${post.cat}`} title={post.title} icon={post.icon} image={post.img} label="LEGAL INSIGHT" lead={d.lead} aside={<nav className="detail-nav" aria-label="In this article"><h3>In this article</h3>{d.sections.map(([h])=><a href={`#${slugify(h)}`} key={h}>{h}</a>)}</nav>}>{d.sections.map(([h,p])=><section id={slugify(h)} key={h} data-rise><h3>{h}</h3><p>{p}</p></section>)}<p className="detail-note"><Info aria-hidden="true"/>This article is general information, not legal advice. Please speak to a lawyer about your own circumstances.</p></DetailLayout>
}
