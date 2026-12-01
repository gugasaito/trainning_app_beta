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
 }else{
  for(let index=0;index<(type==='plates'?18:24);index++){
   const particle=document.createElement('i');
   particle.style.setProperty('--angle',index*15+'deg');
   particle.style.setProperty('--distance',100+index%5*27+'px');
   particle.style.setProperty('--left',(index*37%93+3)+'%');
   particle.style.setProperty('--delay',index%6*48+'ms');
   effect.append(particle);
  }
 }
 if(label){
  const text=document.createElement('strong');
  text.textContent=label;
  effect.append(text);
 }
 document.body.append(effect);
 setTimeout(()=>effect.remove(),type==='plates'?1450:950);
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
