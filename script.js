const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>obs.observe(x));
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));
const dishes=[['Ilish','A Bengali favourite, served with the taste of home.','https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=85'],['Chingri','A much-loved taste from the rivers and delta.','https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85'],['Kakra','A rich coastal delicacy, prepared with Bengali flavours.','https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85'],['Amudi Fish Fry','Crisp, golden and full of local flavour.','https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85'],['Chicken','A comforting classic for a hearty meal.','https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85'],['Mutton','A slow-cooked Bengali favourite.','https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85']];let i=0;function dish(n){i=(n+6)%6;document.getElementById('dishno').textContent=String(i+1).padStart(2,'0')+' / 06';document.getElementById('dishname').textContent=dishes[i][0];document.getElementById('dishdesc').textContent=dishes[i][1];document.getElementById('plate').style.backgroundImage=`url('${dishes[i][2]}')`}document.getElementById('next').onclick=()=>dish(i+1);document.getElementById('prev').onclick=()=>dish(i-1);

/* Hero scroll response: gentle camera pull and parallax, with reduced-motion support. */
(() => {
  const hero = document.querySelector('.hero');
  const scene = document.querySelector('.hero-bg');
  if (!hero || !scene) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;
  let ticking = false;
  const updateHero = () => {
    const rect = hero.getBoundingClientRect();
    const total = Math.max(1, hero.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / total));
    const scale = 1.035 + progress * 0.075;
    const shift = progress * 34;
    scene.style.setProperty('--hero-scale', scale.toFixed(3));
    scene.style.setProperty('--hero-shift', shift.toFixed(1) + 'px');
    ticking = false;
  };
  const requestUpdate = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateHero);
    }
  };
  window.addEventListener('scroll', requestUpdate, {passive:true});
  window.addEventListener('resize', requestUpdate);
  updateHero();
})();
