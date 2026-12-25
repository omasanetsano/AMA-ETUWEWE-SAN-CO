import{useState}from'react';
import{ArrowUpRight}from'lucide-react';
import{motion}from'framer-motion';
import{MapPin,Clock,EnvelopeSimple,Phone as PhoneIcon,Siren}from'@phosphor-icons/react';
import{InnerHero,Heading,Ico,Label}from'../components.jsx';
import{ease}from'../motion.js';
import{allPractices,contact,offices}from'../data.js';

// The site has no server, so the form hands the request to the visitor's own email app.
function ConsultationForm(){
 const[request,setRequest]=useState(''),[copied,setCopied]=useState('');
 const submit=e=>{
  e.preventDefault();
  const form=e.currentTarget;
  for(const field of form.querySelectorAll('input,textarea'))field.value=field.value.trim();
  if(!form.reportValidity())return;
  const f=Object.fromEntries(new FormData(form));
  const lines=[`Full name: ${f.name}`,`Email address: ${f.email}`,`Company name: ${f.company||'Not given'}`,`Phone number: ${f.phone}`,`Type of matter: ${f.matter}`,'',f.message.replace(/\r?\n/g,'\r\n')];
  location.href=`mailto:${contact.email}?subject=${encodeURIComponent(`Consultation request: ${f.matter}`)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
  setRequest(lines.join('\n'));setCopied('')
 };
 const copy=()=>navigator.clipboard.writeText(request).then(()=>setCopied('Copied. Paste it into an email to us.'),()=>setCopied('Copying was blocked by your browser. Please call us instead.'));
 return <form onSubmit={submit}>
  <h3>Request a consultation</h3>
  <div>
   <label>Full name<input name="name" autoComplete="name" required/></label>
   <label>Email address<input name="email" type="email" autoComplete="email" required/></label>
   <label>Company name<input name="company" autoComplete="organization"/></label>
   <label>Phone number<input name="phone" type="tel" autoComplete="tel" pattern="[0-9+\(\)\- ]{7,20}" title="Use 7 to 20 digits, for example 0803 313 6059" required/></label>
  </div>
  <label>Type of matter<select name="matter">{allPractices.map(x=><option key={x[0]}>{x[0]}</option>)}</select></label>
  <label>Message<textarea name="message" rows="5" maxLength={1500} required/></label>
  <button>Continue in Email <ArrowUpRight/></button>
  <p className="form-note" role="status">{request?<>Your request is ready in your email app. Press send there to reach us. If nothing opened, write to <a href={`mailto:${contact.email}`}>{contact.email}</a> or call us.</>:'This opens your email app with your request filled in, ready to send.'}</p>
  {request&&<p className="form-note">No email app? <button type="button" className="text-button" onClick={copy}>Copy your request</button> <span role="status">{copied}</span></p>}
 </form>
}

// Pick an office on the left; the map on the right follows.
function OfficeMap(){
 const[at,setAt]=useState(0),office=offices[at],q=encodeURIComponent(office.query);
 return <section className="office-map"><header><Label>OUR LOCATIONS</Label><Heading>Visit our offices.</Heading></header>
  <div className="office-layout">
   <div className="office-list" data-stagger>{offices.map((o,i)=><article className={i===at?'on':''} key={o.name}>
    {i===at&&<motion.i layoutId="office-bar" transition={{duration:.5,ease}}/>}
    <button aria-pressed={i===at} onClick={()=>setAt(i)}><Ico as={MapPin}/><span><strong>{o.name}</strong>{o.lines[0]}<br/>{o.lines[1]}</span></button>
    <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.query)}`} target="_blank" rel="noreferrer">Get directions to {o.city} <ArrowUpRight/></a>
   </article>)}</div>
   <div className="map-frame"><iframe key={office.name} title={`Map of the ${office.name}`} src={`https://www.google.com/maps?q=${q}&z=15&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
  </div>
 </section>
}

export default function ContactPage(){return <><InnerHero eyebrow="START A CONFIDENTIAL CONVERSATION" title="Get In Touch" image="/images/gavel.jpg"/><section className="contact contact-page"><div><Label>AVAILABLE FOR URGENT MATTERS</Label><Heading>Have legal questions? Ask our experts.</Heading><div className="contact-tiles" data-stagger><p><Ico as={Clock}/><span>Monday to Friday, 8:00 AM to 6:00 PM<br/>Saturday, 9:00 AM to 2:00 PM</span></p><p><Ico as={Siren}/><span>Emergency legal support is available by telephone.</span></p><a href="tel:+2348033136059"><Ico as={PhoneIcon}/>0803 313 6059</a><a href="tel:+2348093336059"><Ico as={PhoneIcon}/>0809 333 6059</a><a href="mailto:info@amaetulegal.org"><Ico as={EnvelopeSimple}/>info@amaetulegal.org</a></div></div><ConsultationForm/></section><OfficeMap/></>}
