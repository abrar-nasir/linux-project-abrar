const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const touch=matchMedia('(pointer:coarse)').matches;
const c=document.getElementById('stars'),x=c.getContext('2d');
let W,H,s=[],sp=[],mx=-999,my=-999;
function ember(y){return{x:Math.random()*W,y:y,r:Math.random()*2+.5,v:Math.random()*1.4+.3,d:Math.random()-.5,h:Math.random()*40};}
function size(){W=c.width=innerWidth;H=c.height=innerHeight;s=Array.from({length:Math.min(140,W/9|0)},()=>ember(Math.random()*H));}
function burst(px,py,n){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=Math.random()*5+1;sp.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:1});}}
function draw(){
x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
s.forEach((t,i)=>{const dx=t.x-mx,dy=t.y-my,d=Math.hypot(dx,dy);
if(d>0&&d<120){t.x+=dx/d*(120-d)*.06;t.y+=dy/d*(120-d)*.06;}
const a=Math.max(0,t.y/H);
x.fillStyle='hsla('+t.h+',100%,55%,'+a*.18+')';x.fillRect(t.x-t.r*2,t.y-t.r*2,t.r*5,t.r*5);
x.fillStyle='hsla('+t.h+',100%,60%,'+a+')';x.fillRect(t.x,t.y,t.r,t.r*3);
t.y-=t.v;t.x+=t.d;if(t.y<0)s[i]=ember(H);});
for(let i=sp.length-1;i>=0;i--){const p=sp[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.12;p.vx*=.98;p.l-=.02;
if(p.l<=0){sp.splice(i,1);continue;}
x.fillStyle='rgba(255,'+(120+p.l*100|0)+',40,'+p.l+')';x.fillRect(p.x,p.y,2,2+p.l*4);}
requestAnimationFrame(draw);}
size();addEventListener('resize',size);draw();

const bar=document.createElement('div');bar.id='prog';document.body.appendChild(bar);
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(m>0?scrollY/m*100:0)+'%';},{passive:true});

const fl=document.createElement('div');fl.id='flash';document.body.appendChild(fl);
(function z(){setTimeout(()=>{fl.classList.add('on');setTimeout(()=>fl.classList.remove('on'),140);z();},5000+Math.random()*7000);})();

let cur,ring,rx=0,ry=0;
if(!touch){
document.body.classList.add('has-cur');
cur=document.createElement('div');cur.id='cur';ring=document.createElement('div');ring.id='ring';
document.body.append(ring,cur);
(function f(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)';cur.style.transform='translate('+mx+'px,'+my+'px)';requestAnimationFrame(f);})();
document.querySelectorAll('a,.btn,.card,.chips li').forEach(e=>{e.addEventListener('mouseenter',()=>ring.classList.add('big'));e.addEventListener('mouseleave',()=>ring.classList.remove('big'));});
}
const heroImg=document.querySelector('.hero img');
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;
if(!reduce&&Math.random()<.25)burst(mx,my,1);
if(heroImg&&!touch)heroImg.style.translate=((e.clientX/innerWidth-.5)*-26)+'px '+((e.clientY/innerHeight-.5)*-20)+'px';});
addEventListener('click',e=>{burst(e.clientX,e.clientY,40);document.body.classList.add('hit');setTimeout(()=>document.body.classList.remove('hit'),360);});

if(!touch)document.querySelectorAll('.card').forEach(k=>{
k.addEventListener('pointermove',e=>{const r=k.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
k.style.setProperty('--rx',((.5-py)*10)+'deg');k.style.setProperty('--ry',((px-.5)*12)+'deg');
k.style.setProperty('--mx',px*100+'%');k.style.setProperty('--my',py*100+'%');});
k.addEventListener('pointerleave',()=>{k.style.setProperty('--rx','0deg');k.style.setProperty('--ry','0deg');});});

const h1=document.querySelector('h1');if(h1)h1.dataset.text=h1.textContent;

const el=document.getElementById('role');
if(el){const roles=['Robotics Engineer','AI Developer','Cloud Learner','Future Innovator'];let i=0,j=0,del=false;
function tick(){const w=roles[i];el.textContent=w.slice(0,j);
if(!del&&j<w.length){j++;setTimeout(tick,80);}
else if(!del){del=true;setTimeout(tick,1200);}
else if(j>0){j--;setTimeout(tick,35);}
else{del=false;i=(i+1)%roles.length;setTimeout(tick,250);}}
tick();}

const chars='█▓▒░<>/\\|#%&@01';
function scramble(n){if(reduce||n.children.length)return;const t=n.textContent,L=t.length;let f=0;
const id=setInterval(()=>{n.textContent=t.split('').map((ch,i)=>ch===' '?' ':(i<f/2?ch:chars[Math.random()*chars.length|0])).join('');
if(++f>L*2+2){n.textContent=t;clearInterval(id);}},30);}

function reveals(){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;
const n=e.target;n.classList.add('show');io.unobserve(n);
if(n.matches('h2,.eyebrow'))scramble(n);
setTimeout(()=>{n.style.transitionDelay='';},1200);}),{threshold:.12});
document.querySelectorAll('.eyebrow,h1,.role,.lead,.btn,h2,.card,.chips li').forEach((n,k)=>{n.classList.add('reveal');n.style.transitionDelay=(k%6)*90+'ms';io.observe(n);});}

let first=true;try{first=!sessionStorage.getItem('booted');sessionStorage.setItem('booted','1');}catch(e){}
const pre=document.createElement('div');pre.id='boot';
pre.innerHTML='<div class="bt"><pre></pre><div class="bb"><i></i></div><b>0%</b></div>';
document.body.prepend(pre);
const bl=pre.querySelector('pre'),bf=pre.querySelector('i'),bp=pre.querySelector('b');
const L=['> WOLF-OS v1.0 BOOT','> LOADING MODULES ........ OK','> LINKING AWS EC2 ......... OK','> DOCKER CONTAINER ........ ONLINE','> FIREWALL ................ ARMED','> ACCESS GRANTED'];
const T=first?2200:550,t0=performance.now();
(function f(now){const p=Math.min(1,(now-t0)/T);
bf.style.width=p*100+'%';bp.textContent=(p*100|0)+'%';bl.textContent=L.slice(0,Math.ceil(p*L.length)).join('\n');
if(p<1)requestAnimationFrame(f);
else{pre.classList.add('done');setTimeout(()=>pre.remove(),1000);document.body.classList.add('ready','hit');setTimeout(()=>document.body.classList.remove('hit'),400);reveals();}})(t0);
