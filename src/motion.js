// One motion language for the whole site: things rise into place, headings
// unmask word by word, photos open like a shutter. Same curve everywhere.
//   data-words    heading made of masked words (see Heading in components.jsx)
//   data-stagger  children arrive one after another
//   data-rise     a single block
//   data-mask     frame whose image opens
const EASE='cubic-bezier(.16,1,.3,1)';
export const ease=[.16,1,.3,1];
export const reducedMotion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

const play=(el,frames,duration,delay)=>el.animate(frames,{duration,delay,easing:EASE,fill:'backwards'});

const reveal={
 words(el,delay){
  const words=[...el.querySelectorAll('.w>span')],step=Math.min(38,420/words.length);
  words.forEach((w,i)=>play(w,{transform:['translateY(115%)','none']},900,delay+i*step))
 },
 rise(el,delay){
  play(el,{opacity:[0,1],transform:['translateY(28px)','none']},700,delay);
  const icon=el.querySelector('.ico svg');
  if(icon)play(icon,{opacity:[0,1],transform:['scale(.5) rotate(-14deg)','none']},700,delay+110)
 },
 mask(el,delay){
  play(el,{clipPath:['inset(100% 0 0 0)','inset(0)']},1000,delay);
  const img=el.querySelector('img');
  if(img)play(img,{transform:['scale(1.18)','none']},1300,delay)
 }
};

export function startReveals(heroDelay=0){
 if(reducedMotion())return()=>{};
 const started=performance.now(),kinds=new Map();
 document.querySelectorAll('[data-words]').forEach(el=>kinds.set(el,'words'));
 document.querySelectorAll('[data-rise]').forEach(el=>kinds.set(el,'rise'));
 document.querySelectorAll('[data-stagger]').forEach(g=>[...g.children].forEach(el=>kinds.set(el,'rise')));
 document.querySelectorAll('[data-mask]').forEach(el=>kinds.set(el,'mask'));
 kinds.forEach((kind,el)=>el.classList.add(`pre-${kind}`));
 const io=new IntersectionObserver(entries=>{
  let i=0;
  entries.filter(e=>e.isIntersecting).forEach(({target})=>{
   const kind=kinds.get(target),inHero=target.closest('.hero,.inner-hero');
   io.unobserve(target);
   target.classList.remove(`pre-${kind}`);
   reveal[kind](target,(inHero?Math.max(0,heroDelay-(performance.now()-started)):0)+Math.min(i++*65,400))
  })
 },{rootMargin:'0px 0px -7%'});
 kinds.forEach((_,el)=>io.observe(el));
 return()=>io.disconnect()
}
