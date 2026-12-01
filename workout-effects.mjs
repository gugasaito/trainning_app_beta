const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));

export async function workoutCountdown(){
 const dialog=document.createElement('dialog');
 dialog.className='workout-countdown';
 dialog.setAttribute('aria-label','Contagem para iniciar treino');
 dialog.innerHTML='<div class="countdown-ring" role="status"></div>';
 dialog.addEventListener('cancel',event=>event.preventDefault());
 document.body.append(dialog);
 try{
  dialog.showModal();
  const ring=dialog.firstElementChild;
  for(const number of [3,2,1]){
   ring.textContent=number;
   ring.classList.remove('countdown-pulse');
   void ring.offsetWidth;
   ring.classList.add('countdown-pulse');
   await delay(1000);
  }
  ring.textContent='Vai!';
  ring.classList.add('countdown-burst');
  if(!reducedMotion())await delay(340);
 }finally{dialog.remove();}
}

export function workoutEffect(type,label=''){
 document.querySelector('.workout-effect')?.remove();
 if(reducedMotion()&&!label)return;
 const effect=document.createElement('div');
 effect.className='workout-effect effect-'+type;
 effect.setAttribute('aria-hidden','true');
 if(type==='lift'){
  effect.innerHTML='<div class="lifting-bar"><i></i><i></i></div>';
 }else if(!reducedMotion()){
  const plates=type==='plates',finale=type==='finale';
  const count=plates?12:finale?54:34;
  const fragment=document.createDocumentFragment();
  for(let index=0;index<count;index++){
   const particle=document.createElement('i');
   const angle=2*Math.PI*index/count,reach=.58+(index%5)*.13;
   particle.style.setProperty('--dx',Math.cos(angle)*reach*54+'vw');
   particle.style.setProperty('--dy',Math.sin(angle)*reach*44+'vh');
   particle.style.setProperty('--angle',angle+'rad');
   particle.style.setProperty('--delay',index%6*26+'ms');
   particle.style.setProperty('--spin',(index%2?1:-1)*(440+index*27)+'deg');
   particle.style.setProperty('--size',(plates?43+index%5*10:12+index%4*7)+'px');
   fragment.append(particle);
  }
  effect.append(fragment);
 }
 if(label){
  const text=document.createElement('strong');
  text.textContent=label;
  effect.append(text);
 }
 document.body.append(effect);
 setTimeout(()=>effect.remove(),type==='plates'||type==='finale'?1700:1200);
}

export function startRestClock(){
 const clock=document.querySelector('[data-rest-clock]');
 if(!clock)return;
 const start=Number(clock.dataset.restClock);
 function tick(){
  if(!clock.isConnected)return;
  const elapsed=Math.max(0,Date.now()-start);
  clock.textContent=[Math.floor(elapsed/60000),Math.floor(elapsed/1000)%60].map(value=>String(value).padStart(2,'0')).join(':')+'.'+String(elapsed%1000).padStart(3,'0');
  requestAnimationFrame(tick);
 }
 tick();
}
