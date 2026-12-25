import{Fragment,useEffect,useLayoutEffect,useRef,useState}from'react';
import{ArrowUpRight,Menu,X}from'lucide-react';
import{EnvelopeSimple,Phone,CalendarCheck}from'@phosphor-icons/react';
import{motion,AnimatePresence,animate,useInView,useMotionValueEvent,useScroll,useTransform}from'framer-motion';
import{navLinks,practices,practicePath}from'./data.js';
import{ease,reducedMotion,startReveals}from'./motion.js';

export function Header(){
 const[open,setOpen]=useState(false),[solid,setSolid]=useState(false),[away,setAway]=useState(false),menuRef=useRef(null);
 const{scrollY}=useScroll();
 useMotionValueEvent(scrollY,'change',y=>{
  const before=scrollY.getPrevious()??0;
  setSolid(y>40);
  if(Math.abs(y-before)>3)setAway(y>before&&y>320)
 });
 useEffect(()=>{
  if(!open)return;
  const wide=matchMedia('(min-width:1241px)'),close=()=>setOpen(false),onKey=e=>{if(e.key==='Escape'){close();menuRef.current?.focus()}},behind=document.querySelectorAll('main,footer');
  document.documentElement.style.overflow='hidden';behind.forEach(el=>{el.inert=true});
  addEventListener('keydown',onKey);wide.addEventListener('change',close);
  return()=>{document.documentElement.style.overflow='';behind.forEach(el=>{el.inert=false});removeEventListener('keydown',onKey);wide.removeEventListener('change',close)}
 },[open]);
 // The glass sits outside the header: inside it, the browser would not blur the page behind.
 return <><AnimatePresence>{open&&<motion.div className="menu-glass" aria-hidden="true" onClick={()=>setOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,transition:{duration:.25}}} transition={{duration:.35,ease}}/>}</AnimatePresence><header className={`nav${solid?' solid':''}${open?' open':''}${away&&!open?' away':''}`}><a className="logo" href="/"><span><img src="/ama-symbol.png" alt=""/></span>AMA ETUWEWE (SAN) & CO.</a><nav>{navLinks.map(x=><a className={(x[1]==='/'?location.pathname==='/':location.pathname.startsWith(x[1]))?'active':''} href={x[1]} key={x[0]}>{x[0]}</a>)}</nav><a className="consult" href="/contact">Free Consultation <ArrowUpRight/></a><button ref={menuRef} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} className="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><AnimatePresence>{open&&<motion.div className="mobile-nav" initial={{opacity:0,y:-15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15,transition:{duration:.2}}} transition={{duration:.35,ease}}>{[...navLinks,['Contact','/contact']].map((x,i)=><motion.a href={x[1]} onClick={()=>setOpen(false)} key={x[0]} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.4,ease,delay:.05+i*.035}}>{x[0]}<ArrowUpRight/></motion.a>)}</motion.div>}</AnimatePresence></header></>
}

export function Label({children}){return <p className="label"><i/>{children}</p>}

export function Ico({as:Icon}){return <span className="ico"><Icon weight="light" aria-hidden="true"/></span>}

// Heading whose words slide up from behind a mask. Use \n for a forced line break.
export function Heading({as:Tag='h2',children}){
 return <Tag data-words aria-label={children.replaceAll('\n',' ')}>{children.split('\n').map((line,l)=><Fragment key={l}>{l>0&&<br/>}{line.split(' ').map((w,i)=><Fragment key={i}>{i>0&&' '}<span className="w" aria-hidden="true"><span>{w}</span></span></Fragment>)}</Fragment>)}</Tag>
}

// Heading on the left, supporting text or content on the right.
export function Intro({label,title,alt,children}){return <section className={`page-intro${alt?' alt':''}`}><div><Label>{label}</Label><Heading>{title}</Heading></div>{children&&<div data-stagger>{children}</div>}</section>}

// Counts up to the number in "1,000+" the first time it is seen.
export function CountUp({value}){
 const ref=useRef(null),seen=useInView(ref,{once:true,amount:.6});
 useEffect(()=>{
  if(!seen||reducedMotion())return;
  const end=+value.replace(/\D/g,''),suffix=value.replace(/[\d,]/g,''),pad=value.startsWith('0')?2:1;
  const run=animate(0,end,{duration:1.4,ease,onUpdate:n=>{ref.current.textContent=Math.round(n).toLocaleString('en').padStart(pad,'0')+suffix}});
  return()=>run.stop()
 },[seen,value]);
 return <strong><span className="sr-only">{value}</span><span ref={ref} aria-hidden="true">{value}</span></strong>
}

// Hero photo: settles from a slight zoom, then drifts slower than the page.
export function HeroMedia({image,position='center'}){
 const{scrollY}=useScroll(),y=useTransform(scrollY,[0,800],[0,150]);
 return <motion.div className="hero-media" style={{y}} aria-hidden="true"><motion.img src={image} alt="" style={{objectPosition:position}} initial={{scale:1.12}} animate={{scale:1}} transition={{duration:1.8,ease}}/></motion.div>
}

export function InnerHero({eyebrow,title,icon:Icon,image='/images/ama-etuwewe-office-hd.jpg',position}){return <section className="inner-hero"><HeroMedia image={image} position={position}/><div className="inner-hero-copy"><div><p data-rise>{eyebrow}</p><Heading as="h1">{title}</Heading></div>{Icon&&<div className="hero-icon" data-rise><Ico as={Icon}/></div>}</div></section>}

export function SharedFooter(){return <footer><div className="footer-top"><a className="logo" href="/"><span><img src="/ama-symbol.png" alt=""/></span>AMA ETUWEWE (SAN) & CO.</a><Heading>Legal excellence since 1998.</Heading></div><div className="footer-grid"><div><p>Legal Practitioners, Arbitrators and Notary Public serving clients across Nigeria.</p></div><div><b>FIRM</b><a href="/about">Our Firm</a><a href="/attorneys">Attorneys</a><a href="/case-studies">Case Studies</a></div><div><b>PRACTICE</b>{practices.slice(0,4).map(([name,Icon])=><a href={practicePath(name)} key={name}><Icon aria-hidden="true"/>{name}</a>)}</div><div><b>CONTACT</b><a href="mailto:info@amaetulegal.org"><EnvelopeSimple aria-hidden="true"/>Email</a><a href="tel:+2348033136059"><Phone aria-hidden="true"/>Telephone</a><a href="/contact"><CalendarCheck aria-hidden="true"/>Consultation</a></div></div><div className="copyright">© {new Date().getFullYear()} AMA ETUWEWE (SAN) & CO. <span>Warri · Abuja</span></div></footer>}

export function CTA(){return <section className="page-cta"><div><Label>TRUSTED REPRESENTATION</Label><Heading>Our team works tirelessly to help clients regain control, clarity and confidence.</Heading></div><div className="cta-links" data-stagger><a href="/contact"><Ico as={CalendarCheck}/><b>Speak With An Attorney</b><ArrowUpRight/></a><a href="tel:+2348033136059"><Ico as={Phone}/><b>0803 313 6059</b><ArrowUpRight/></a><a href="mailto:info@amaetulegal.org"><Ico as={EnvelopeSimple}/><b>info@amaetulegal.org</b><ArrowUpRight/></a></div></section>}

// The intro screen plays once per visit, not on every page.
function firstVisit(){try{if(sessionStorage.getItem('intro'))return false;sessionStorage.setItem('intro','1')}catch{return false}return!reducedMotion()}

export function PageEffects(){
 const[intro]=useState(firstVisit),[loading,setLoading]=useState(intro);
 const{scrollYProgress}=useScroll();
 useLayoutEffect(()=>startReveals(intro?800:80),[intro]);
 useEffect(()=>{const t=setTimeout(()=>setLoading(false),750);return()=>clearTimeout(t)},[]);
 return <><motion.div className="scroll-progress" style={{scaleX:scrollYProgress}}/><AnimatePresence>{loading&&<motion.div className="page-loader" initial={{y:0}} exit={{y:'-100%'}} transition={{duration:.65,ease:[.76,0,.24,1]}}><motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.4,ease}}><img src="/ama-symbol.png" alt=""/><span>AMA ETUWEWE (SAN) & CO.</span></motion.div><motion.i initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:.65,ease:[.65,0,.35,1]}}/></motion.div>}</AnimatePresence></>
}
