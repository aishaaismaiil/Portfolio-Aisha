const menu=document.querySelector('.menu'),links=document.querySelector('.links');if(menu)menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);links.classList.toggle('open',open)});document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){links?.classList.remove('open');menu?.setAttribute('aria-expanded','false')}});document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let n=0;document.querySelectorAll('.project[data-category]').forEach(p=>{p.hidden=b.dataset.filter!=='all'&&p.dataset.category!==b.dataset.filter;if(!p.hidden)n++});const s=document.getElementById('filter-status');if(s)s.textContent=document.documentElement.lang==='en'?n+(n===1?' project shown.':' projects shown.'):n+(n===1?' projeto apresentado.':' projetos apresentados.')}));document.querySelectorAll('[data-copy-email]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('tasmiya.ismail07@gmail.com');const t=document.getElementById('toast');t.hidden=false;t.textContent=document.documentElement.lang==='en'?'Email copied.':'Email copiado.';setTimeout(()=>t.hidden=true,2500)}catch{window.location.href='mailto:tasmiya.ismail07@gmail.com'}}));
document.documentElement.classList.add('js');(()=>{const els=document.querySelectorAll('.reveal');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))})();

/* Sons da interface: sintetizados no navegador, sem ficheiros. Ligados por defeito, com botão para desligar. */
(()=>{const btn=document.querySelector('.sound');let on=true;try{on=localStorage.getItem('ai_sound')!=='off'}catch(e){}
let ctx=null,unlocked=false,last=0;
const set=v=>{on=v;btn&&btn.setAttribute('aria-pressed',String(v));try{localStorage.setItem('ai_sound',v?'on':'off')}catch(e){}};set(on);
const unlock=()=>{if(unlocked)return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();unlocked=true}catch(e){}};
['pointerdown','keydown','touchstart'].forEach(t=>window.addEventListener(t,unlock,{passive:true}));
function tone(freqs,dur,vol,type){if(!on||!ctx||ctx.state!=='running')return;const t=ctx.currentTime;freqs.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),st=t+i*0.055;o.type=type||'sine';o.frequency.setValueAtTime(f,st);g.gain.setValueAtTime(0.0001,st);g.gain.exponentialRampToValueAtTime(vol,st+0.012);g.gain.exponentialRampToValueAtTime(0.0001,st+dur);o.connect(g).connect(ctx.destination);o.start(st);o.stop(st+dur+0.02)})}
const hover=()=>{const n=performance.now();if(n-last<70)return;last=n;tone([1320],0.07,0.018,'sine')};
const click=()=>tone([880,1320],0.16,0.04,'triangle');
const chime=()=>tone([660,990,1320],0.35,0.035,'sine');
document.querySelectorAll('.project,.links a,.btn,.filterbar button,.tile,.service,.faq summary').forEach(el=>el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover()}));
document.addEventListener('click',e=>{if(e.target.closest('.sound'))return;if(e.target.closest('a,button,summary'))click()});
btn&&btn.addEventListener('click',()=>{unlock();set(!on);if(on)setTimeout(chime,30)});
})();

/* Pré-visualização ao vivo: ao passar o cursor, o cartão carrega o site real em miniatura. */
(()=>{if(!matchMedia('(hover:hover)').matches)return;
document.querySelectorAll('.project').forEach(card=>{const link=card.querySelector('.live-link'),art=card.querySelector('.project-art');if(!link||!art||art.matches('.rumo,.stellamus'))return;let timer=null,frame=null;
const fit=()=>{if(frame)frame.style.transform='scale('+(art.clientWidth/1280)+')';frame&&(frame.style.height=Math.ceil(art.clientHeight*1280/art.clientWidth)+'px')};
card.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;timer=setTimeout(()=>{if(!frame){frame=document.createElement('iframe');frame.className='live';frame.title='';frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.loading='eager';frame.addEventListener('load',()=>frame.classList.add('ready'));frame.src=link.href;art.insertBefore(frame,art.querySelector('.preview-tag'))}fit()},250)});
card.addEventListener('pointerleave',()=>clearTimeout(timer));
addEventListener('resize',fit)})})();
