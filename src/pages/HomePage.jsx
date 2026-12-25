import{useEffect,useRef,useState}from'react';
import{ArrowUpRight}from'lucide-react';
import{motion,useScroll,useTransform,useSpring}from'framer-motion';
import{CalendarCheck,Trophy,UsersThree,MapPin,Medal,GraduationCap,MicrophoneStage}from'@phosphor-icons/react';
import{HeroMedia,Heading,CountUp,Ico,Label,CTA}from'../components.jsx';
import{practices,cases,practicePath,casePath}from'../data.js';

function PracticeRail(){
 const ref=useRef(null),railRef=useRef(null),trackRef=useRef(null);
 const[dist,setDist]=useState(0);
 const{scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 const smooth=useSpring(scrollYProgress,{stiffness:140,damping:30,mass:.4});
 const x=useTransform(smooth,[0,1],[0,-dist]);
 useEffect(()=>{
  const measure=()=>{
   const wide=matchMedia('(min-width:901px)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
   setDist(wide?Math.max(0,trackRef.current.scrollWidth-railRef.current.clientWidth):0)
  };
  measure();
  const ro=new ResizeObserver(measure);ro.observe(railRef.current);ro.observe(trackRef.current);
  return()=>ro.disconnect()
 },[]);
 // Keyboard users: move the page to where the focused card is on screen.
 const showFocused=e=>{
  if(!dist||!e.target.matches(':focus-visible'))return;
  const card=e.target.closest('.pr-card,.pr-cta'),offset=card.getBoundingClientRect().left-trackRef.current.getBoundingClientRect().left;
  scrollTo({top:ref.current.getBoundingClientRect().top+scrollY+Math.min(offset,dist)})
 };
 return <section id="practice" className="pr" ref={ref} style={{'--dist':`${dist}px`}}>
  <div className="pr-pin">
   <header className="pr-head"><div><Label>CONFIDENCE, RESILIENCE & STRATEGIC PRECISION</Label><Heading>We are driven by a clear purpose to protect rights & pursue fair outcomes.</Heading></div><a className="pr-btn pr-btn-light" href="/about">Learn More <ArrowUpRight/></a></header>
   <div className="pr-rail" ref={railRef}>
    <motion.div className="pr-track" ref={trackRef} onFocus={showFocused} style={{x:dist?x:0}}>
     {practices.map(([name,Icon,text])=><article className="pr-card" key={name}><Icon weight="thin" aria-hidden="true"/><h3>{name}</h3><p>{text}</p><a className="pr-btn pr-btn-light" href={practicePath(name)}>Read More <ArrowUpRight/></a></article>)}
     <aside className="pr-cta"><h3>We pursue excellence in every interaction and every outcome we work toward.</h3><div><p>We are here to help you make it right because we combine our deep legal knowledge with a strong record to fight for the justice our clients deserve.</p><a className="pr-btn pr-btn-light" href="/contact">Contact an Expert <ArrowUpRight/></a></div></aside>
    </motion.div>
   </div>
   {dist>0&&<div className="pr-progress" aria-hidden="true"><motion.i style={{scaleX:smooth}}/></div>}
  </div>
 </section>
}

export default function HomePage(){return <>
<section id="home" className="hero"><HeroMedia image="/images/hero.jpg"/><div className="shade"/><div className="hero-copy"><Heading as="h1">{'Legal Practitioners,\nArbitrators &\nNotary Public.'}</Heading><p data-rise>Combining professional expertise with a personalised approach to deliver value-added legal services across Nigeria.</p><div className="actions" data-rise><a href="/practice-areas">Practice Areas <ArrowUpRight/></a><a href="/about">Learn More <ArrowUpRight/></a></div></div><div className="hero-bottom" data-rise><em>Trusted legal excellence since 1998.</em><div><a href={practicePath('Corporate Law')}>Corporate Law →</a><a href={practicePath('Energy Law')}>Energy Law →</a></div><p>Backed by broad legal experience and guided by a standard of excellence.</p></div></section>
<section id="firm" className="intro"><div><Label>REFINED ADVOCACY FOR COMPLEX MATTERS</Label><Heading>Delivering trusted legal services with experience and a pledge to justice.</Heading></div><div data-stagger><p>AMA ETUWEWE (SAN) & CO. is a firm of Legal Practitioners, Arbitrators and Notary Public based in Warri, Delta State, with a branch office in Abuja.</p><p>We combine professional expertise with a personalised approach to deliver value-added legal services to every client.</p><a className="line-link" href="/about">About Our Firm <ArrowUpRight/></a></div></section>
<section className="results"><header><Label>DISTINGUISHED CASE RESULTS</Label><Heading>More than twenty-five years of legal service across Nigeria.</Heading></header><div data-stagger>{[['25+','Years of excellence',CalendarCheck],['1,000+','Cases won',Trophy],['20+','Expert attorneys',UsersThree],['02','Office locations',MapPin]].map(([n,text,icon])=><article key={text}><Ico as={icon}/><div><CountUp value={n}/><p>{text}</p></div></article>)}</div></section>
<PracticeRail/>
<section className="founder"><div className="portrait" data-mask><img src="/images/ama-etuwewe-principal-hd.jpg" alt="Ama Vemaark Etuwewe, SAN" loading="lazy"/><span>PRINCIPAL PARTNER</span></div><div><Label>AMA ETUWEWE, SAN · PRINCIPAL PARTNER</Label><Heading>More than thirty-five years of advocacy, leadership and energy-sector experience.</Heading><p>Our firm is built around professional expertise, practical advice and personal attention. We respond quickly and bring experienced counsel to challenging commercial, corporate and litigation matters.</p><ul className="facts" data-stagger><li><Ico as={Medal}/>Senior Advocate of Nigeria, 2019</li><li><Ico as={GraduationCap}/>University of Benin, 1989</li><li><Ico as={MicrophoneStage}/>NBA conference speaker, 2025</li></ul><a className="line-link" href="/attorneys">Meet Our Attorneys <ArrowUpRight/></a></div></section>
<section id="cases" className="cases"><header><Label>SELECTED LEGAL BRIEFS</Label><Heading>High-level representation and consultancy across key sectors.</Heading></header><div>{cases.slice(0,3).map(c=><article key={c.title}><div data-mask><img src={c.img} alt="" loading="lazy"/><span>{c.result}</span></div><p><c.icon aria-hidden="true"/>{c.type}</p><h3>{c.title}</h3><a href={casePath(c)}>View Case <ArrowUpRight/></a></article>)}</div></section>
<CTA/>

</>}
