import{ArrowUpRight}from'lucide-react';
import{InnerHero,Intro,CTA,SharedFooter}from'../components.jsx';
import{posts,postPath}from'../data.js';

export default function BlogPage(){return <><InnerHero eyebrow="IDEAS AND LEGAL PERSPECTIVES" title="Latest Insights" image="/images/case2.jpg"/><Intro label="FROM OUR TEAM" title="Clear perspectives for significant personal and commercial decisions."/><section className="blog-grid">{posts.map(p=><a href={postPath(p)} key={p.title}><div data-mask><img src={p.img} alt=""/></div><p><p.icon aria-hidden="true"/>{p.date} · {p.cat}</p><h2>{p.title}</h2><b>Read Article <ArrowUpRight/></b></a>)}</section><CTA/><SharedFooter/></>}
