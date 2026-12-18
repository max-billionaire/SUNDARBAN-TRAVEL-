(()=>{'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});revealItems.forEach(el=>io.observe(el))}else revealItems.forEach(el=>el.classList.add('visible'));
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}))}
const dishes=[
['Ilish','A Bengali favourite, served with the taste of home.','https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85'],
['Chingri','A much-loved taste from the rivers and delta.','https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85'],
['Kakra','A rich coastal delicacy, prepared with Bengali flavours.','https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85'],
['Amudi Fish Fry','Crisp, golden and full of local flavour.','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85'],
['Chicken','A comforting classic for a hearty meal.','https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85'],
['Mutton','A slow-cooked Bengali favourite.','https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85']];
let dishIndex=0;const plate=document.getElementById('foodPlate'),foodImage=document.getElementById('foodImage');
function setDish(next){dishIndex=(next+dishes.length)%dishes.length;const d=dishes[dishIndex];if(plate)plate.classList.add('changing');window.setTimeout(()=>{const n=document.getElementById('foodName'),desc=document.getElementById('foodDesc'),count=document.getElementById('foodCount');if(n)n.textContent=d[0];if(desc)desc.textContent=d[1];if(count)count.textContent=String(dishIndex+1).padStart(2,'0')+' / 06';if(foodImage)foodImage.src=d[2];if(plate)plate.classList.remove('changing')},180)}
document.getElementById('foodNext')?.addEventListener('click',()=>setDish(dishIndex+1));document.getElementById('foodPrev')?.addEventListener('click',()=>setDish(dishIndex-1));
if(!reduce&&plate){let lastScroll=window.scrollY;let idle;window.addEventListener('scroll',()=>{const y=window.scrollY;if(Math.abs(y-lastScroll)>5&&document.getElementById('food')?.getBoundingClientRect().top<window.innerHeight&&document.getElementById('food')?.getBoundingClientRect().bottom>0){clearTimeout(idle);idle=setTimeout(()=>setDish(dishIndex+1),1600)}lastScroll=y},{passive:true})}
const hero=document.querySelector('.hero');if(hero&&!reduce){let busy=false;window.addEventListener('scroll',()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{const r=hero.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/Math.max(1,hero.offsetHeight)));hero.style.setProperty('--scroll-progress',p);busy=false})},{passive:true})}
})();
/* Enquiry form: prepares a customer request locally until the business contact channel is configured. */
document.querySelectorAll('.enquiry-form').forEach(form=>form.addEventListener('submit',async event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const experience=String(data.get('experience')||'');const isHoney=experience.toLowerCase().includes('honey');const lines=[isHoney?'Sundarban Travel honey order enquiry':'Sundarban Travel enquiry',...Array.from(data.entries()).filter(([k])=>k!=='notes').map(([k,v])=>k+': '+v),data.get('notes')?'Notes: '+data.get('notes'):''];const message=lines.join('\\n');const status=form.querySelector('.form-status');try{await navigator.clipboard.writeText(message);status.textContent=isHoney?'Your honey order enquiry summary has been copied. Price, stock and delivery must be confirmed; the website still needs the official WhatsApp/email connection before this request can be sent.':'Your enquiry summary has been copied. The website still needs the official WhatsApp/email connection before this request can be sent directly.'}catch{status.textContent=isHoney?'Your honey order enquiry details are ready. Online sending needs the official WhatsApp/email connection.':'Your enquiry details are ready. Please copy the details from the form; online sending needs the official WhatsApp/email connection.'}}));

/* Scroll-controlled camera cues for food, night river and honey scenes. */
if(!reduce){
 let framePending=false;
 const sceneProgress=()=>{
  const food=document.querySelector('.food'),boat=document.querySelector('.night'),honey=document.querySelector('.honey');
  const progress=(el)=>{if(!el)return 0;const r=el.getBoundingClientRect();return Math.max(0,Math.min(1,(window.innerHeight-r.top)/(window.innerHeight+r.height)))};
  const fp=progress(food),bp=progress(boat),hp=progress(honey);
  if(food)food.style.setProperty('--food-pullback',(1-fp*.18).toFixed(3));
  if(boat)boat.style.setProperty('--boat-reveal',(0.88+bp*.12).toFixed(3));
  if(honey){honey.style.setProperty('--honey-fill',(12+hp*70)+'%');honey.style.setProperty('--jar-reveal',(0.86+hp*.14).toFixed(3))}
  framePending=false;
 };
 window.addEventListener('scroll',()=>{if(!framePending){framePending=true;requestAnimationFrame(sceneProgress)}},{passive:true});
 window.addEventListener('resize',sceneProgress);sceneProgress();
}


/* Scroll-controlled full-frame documentary scenes of the Sundarban.
   Each frame is one complete photograph with its own environment — no composited cut-outs. */
(()=> {
 const hero=document.querySelector('.hero'),stage=document.getElementById('heroStage');
 if(!hero||!stage)return;
 const frames=[...stage.querySelectorAll('.hero-scene')];
 const label=stage.querySelector('.hero-scene-label');
 const copy=stage.querySelector('.hero-copy');
 const names=['THE TIDAL MANGROVE WORLD','SPOTTED DEER IN THE MANGROVES','WILD BOAR OF THE DELTA','SALTWATER CROCODILE ON THE MUD BANK','THE ROYAL BENGAL TIGER'];
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const clamp=v=>Math.max(0,Math.min(1,v));
 const smooth=(a,b,p)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t)};
 let userScroll=false,lastY=window.scrollY,autoFrame=0;
 function render(p){
  p=clamp(p);
  const centers=[0,.27,.46,.64,.86],width=.18;
  frames.forEach((frame,i)=>{
   const opacity=i===0?1-smooth(.08,.25,p):Math.max(0,Math.min(smooth(centers[i]-width/2,centers[i],p),1-smooth(centers[i],centers[i]+width/2,p)));
   frame.style.opacity=String(opacity);
   const zoom=1.035+smooth(Math.max(0,centers[i]-.13),Math.min(1,centers[i]+.16),p)*.055;
   frame.style.transform='scale('+zoom+')';
   frame.style.filter='brightness('+(i===4?.82:.78)+') saturate('+(i===0?.9:1)+')';
  });
  const text=smooth(.02,.13,p)*(1-smooth(.18,.29,p));
  copy.style.opacity=String(Math.max(text,p>.29?0: text));
  copy.style.transform='translateY('+(18*(1-text))+'px)';
  copy.querySelector('.eyebrow').style.opacity=String(text);
  const current=p<.22?0:p<.39?1:p<.56?2:p<.76?3:4;
  label.textContent=names[current];
  stage.dataset.scene=['river','deer','boar','crocodile','tiger'][current];
  stage.style.setProperty('--hero-progress',p);
  stage.querySelector('.hero-progress span').style.width=(p*100)+'%';
 }
 function fromScroll(){
  const r=hero.getBoundingClientRect(),range=Math.max(1,hero.offsetHeight-stage.offsetHeight);
  return clamp(-r.top/range);
 }
 function onScroll(){
  const y=window.scrollY;
  if(Math.abs(y-lastY)>1){userScroll=true;cancelAnimationFrame(autoFrame);render(fromScroll());}
  lastY=y;
 }
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',()=>{if(userScroll)render(fromScroll())},{passive:true});
 if(reduce){render(1);return;}
 const start=performance.now();
 function autoplay(now){
  if(userScroll)return;
  const p=clamp((now-start)/17000);
  render(p);
  if(p<1)autoFrame=requestAnimationFrame(autoplay);
 }
 autoFrame=requestAnimationFrame(autoplay);
})();
