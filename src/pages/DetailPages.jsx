import{ArrowUpRight}from'lucide-react';
import{InnerHero,Label,CTA,SharedFooter}from'../components.jsx';
import{practicePath}from'../data.js';
import{practiceDetails,departmentDetails,caseDetails,articles}from'../details.js';

function DetailLayout({eyebrow,title,image,label,children}){return <><InnerHero eyebrow={eyebrow} title={title} image={image}/><article className="detail-copy"><Label>{label}</Label>{children}<a href="/contact">Discuss Your Matter <ArrowUpRight/></a></article><CTA/><SharedFooter/></>}

function RelatedPractices({names}){return <><h3>Related practice areas</h3><ul className="detail-list">{names.map(n=><li key={n}><a href={practicePath(n)}>{n} <ArrowUpRight/></a></li>)}</ul></>}

export function PracticeDetail({practice:[name,,text]}){
 const d=practiceDetails[name];
 return <DetailLayout eyebrow="PRACTICE AREA" title={name} label="HOW WE ADVISE"><h2>{d.lead}</h2><p>{text}</p><p>{d.body}</p><h3>How we can help</h3><ul className="detail-list">{d.services.map(s=><li key={s}>{s}</li>)}</ul></DetailLayout>
}

export function DepartmentDetail({department}){
 const d=departmentDetails[department.name];
 return <DetailLayout eyebrow="OUR DEPARTMENTS" title={department.name} image="/images/counsel.jpg" label="DEPARTMENT"><h2>{d.lead}</h2><p>{d.body}</p><h3>Areas covered</h3><p>{department.role}.</p><RelatedPractices names={d.related}/></DetailLayout>
}

export function CaseDetail({item}){
 const d=caseDetails[item.type];
 return <DetailLayout eyebrow={item.result} title={item.type.toLowerCase().replace(/^./,c=>c.toUpperCase())} image={item.img} label="SELECTED BRIEF"><h2>{item.title}</h2><p>{d.body}</p><RelatedPractices names={d.related}/></DetailLayout>
}

export function ArticlePage({post}){
 const d=articles[post.title];
 return <DetailLayout eyebrow={`${post.date} · ${post.cat}`} title={post.title} image={post.img} label="LEGAL INSIGHT"><h2>{d.lead}</h2>{d.sections.map(([h,p])=><section key={h}><h3>{h}</h3><p>{p}</p></section>)}<p className="detail-note">This article is general information, not legal advice. Please speak to a lawyer about your own circumstances.</p></DetailLayout>
}
