import{useState}from'react';
import{ArrowUpRight,Mail,Phone,MapPin,ExternalLink,Navigation}from'lucide-react';
import{InnerHero,Label,SharedFooter}from'../components.jsx';
import{allPractices,contact}from'../data.js';

// The site has no server, so the form hands the request to the visitor's own email app.
function ConsultationForm(){
 const[sent,setSent]=useState(false);
 const submit=e=>{
  e.preventDefault();
  const f=Object.fromEntries(new FormData(e.currentTarget));
  const lines=[`Full name: ${f.name}`,`Email address: ${f.email}`,`Company name: ${f.company||'Not given'}`,`Phone number: ${f.phone}`,`Type of matter: ${f.matter}`,'',f.message.replace(/\r?\n/g,'\r\n')];
  location.href=`mailto:${contact.email}?subject=${encodeURIComponent(`Consultation request: ${f.matter}`)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
  setSent(true)
 };
 return <form onSubmit={submit}>
  <h3>Request a consultation</h3>
  <div>
   <label>Full name<input name="name" autoComplete="name" required/></label>
   <label>Email address<input name="email" type="email" autoComplete="email" required/></label>
   <label>Company name<input name="company" autoComplete="organization"/></label>
   <label>Phone number<input name="phone" type="tel" autoComplete="tel" required/></label>
  </div>
  <label>Type of matter<select name="matter">{allPractices.map(x=><option key={x[0]}>{x[0]}</option>)}</select></label>
  <label>Message<textarea name="message" rows="5" maxLength={1500} required/></label>
  <button>Continue in Email <ArrowUpRight/></button>
  <p className="form-note" role="status">{sent?<>Your request is ready in your email app. Press send there to reach us. If nothing opened, write to <a href={`mailto:${contact.email}`}>{contact.email}</a> or call us.</>:'This opens your email app with your request filled in, ready to send.'}</p>
 </form>
}

function OfficeMap(){const map='https://www.google.com/maps?q=Gottgunst+Villa,+27+Gbiaye+Street,+3rd+Marine+Gate,+Warri,+Delta+State,+Nigeria&output=embed';const directions='https://www.google.com/maps/dir/?api=1&destination=Gottgunst+Villa%2C+27+Gbiaye+Street%2C+3rd+Marine+Gate%2C+Warri%2C+Delta+State%2C+Nigeria';return <section className="office-map"><header><Label>OUR LOCATIONS</Label><h2>Visit our offices.</h2></header><div className="map-frame"><iframe title="AMA ETUWEWE SAN and Company Warri office map" src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><div className="map-card"><div><strong>Warri Head Office</strong><span>Warri, Delta State, Nigeria</span></div><a href={directions} target="_blank" rel="noreferrer" aria-label="Open Warri office in Google Maps"><ExternalLink/></a><a href={directions} target="_blank" rel="noreferrer" aria-label="Get directions to Warri office"><Navigation/></a></div><a className="map-brand" href={directions} target="_blank" rel="noreferrer"><MapPin/> AMA ETUWEWE (SAN) & CO.</a></div><div className="office-cards"><article><MapPin/><p><strong>Warri Head Office</strong><br/>Gottgunst Villa, 27 Gbiaye Street,<br/>3rd Marine Gate, Warri, Delta State</p></article><article><MapPin/><p><strong>Abuja Office</strong><br/>Plot 450, 45 Road, 1st Avenue,<br/>Gwanrinpa, Abuja, FCT</p></article></div></section>}

export default function ContactPage(){return <><InnerHero eyebrow="START A CONFIDENTIAL CONVERSATION" title="Get In Touch" image="/images/gavel.jpg"/><section className="contact contact-page"><div><Label>AVAILABLE FOR URGENT MATTERS</Label><h2>Have legal questions? Ask our experts.</h2><p>Monday to Friday, 8:00 AM to 6:00 PM. Saturday, 9:00 AM to 2:00 PM. Emergency legal support is available by telephone.</p><a href="mailto:info@amaetulegal.org"><Mail/> info@amaetulegal.org</a><a href="tel:+2348033136059"><Phone/> 0803 313 6059</a><a href="tel:+2348093336059"><Phone/> 0809 333 6059</a></div><ConsultationForm/></section><OfficeMap/><SharedFooter/></>}
