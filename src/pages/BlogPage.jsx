import{ArrowUpRight}from'lucide-react';
import{InnerHero,Label,CTA,SharedFooter}from'../components.jsx';
import{posts,postPath}from'../data.js';

export default function BlogPage(){return <><InnerHero eyebrow="IDEAS AND LEGAL PERSPECTIVES" title="Latest Insights" image="/images/case2.jpg"/><section className="page-intro"><Label>FROM OUR TEAM</Label><h2>Clear perspectives for significant personal and commercial decisions.</h2></section><section className="blog-grid">{posts.map(p=><a href={postPath(p)} key={p.title}><img src={p.img} alt="Article cover" onError={e=>e.currentTarget.src='/images/counsel.jpg'}/><p>{p.date} · {p.cat}</p><h2>{p.title}</h2><b>Read Article <ArrowUpRight/></b></a>)}</section><CTA/><SharedFooter/></>}
