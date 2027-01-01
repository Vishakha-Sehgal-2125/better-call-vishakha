import {content as c} from './content';

const $=<T extends Element=HTMLElement>(s:string,root:ParentNode=document)=>root.querySelector<T>(s)!;
const all=<T extends Element=HTMLElement>(s:string,root:ParentNode=document)=>Array.from(root.querySelectorAll<T>(s));
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const storage={get:(k:string)=>{try{return localStorage.getItem(k)}catch{return null}},set:(k:string,v:string)=>{try{localStorage.setItem(k,v)}catch{/* private browsing */}}};
let effectsMuted=storage.get('v-effects-muted')==='true';
const muteButton=$<HTMLButtonElement>('#sound-toggle');
function syncMute(){muteButton.textContent=effectsMuted?c.ui.unmute:c.ui.mute;muteButton.setAttribute('aria-pressed',String(effectsMuted));}
syncMute();
muteButton.addEventListener('click',()=>{effectsMuted=!effectsMuted;storage.set('v-effects-muted',String(effectsMuted));syncMute();});
// A quiet, original telephone-like effect. Media volume is controlled by each video.
let audioContext:AudioContext|undefined;
function ring(){
  if(effectsMuted)return;
  audioContext??=new AudioContext();
  void audioContext.resume();
  const now=audioContext.currentTime;
  for(const [delay,frequency] of [[0,440],[0,480],[.19,440],[.19,480]]){
    const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();
    oscillator.type='sine';oscillator.frequency.value=frequency;
    gain.gain.setValueAtTime(0,now+delay);gain.gain.linearRampToValueAtTime(.025,now+delay+.01);gain.gain.exponentialRampToValueAtTime(.001,now+delay+.14);
    oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start(now+delay);oscillator.stop(now+delay+.15);
  }
}

const services=all<HTMLElement>('.service');
const spineButtons=all<HTMLButtonElement>('.spine-toggle');
let activeService=0;
function measurePanels(){
  const row=$('.spines');
  const width=row.getBoundingClientRect().width;
  const closed=innerWidth<1200?64:80;
  row.style.setProperty('--panel-width',`${innerWidth>=900?Math.max(260,width-closed*(services.length-1)):width}px`);
}
function openService(index:number,focus=false){
  activeService=(index+services.length)%services.length;
  services.forEach((service,i)=>{
    const active=i===activeService;service.classList.toggle('is-open',active);
    spineButtons[i].setAttribute('aria-expanded',String(active));
    $<HTMLElement>('.spine-panel',service).inert=!active;
  });
  if(focus)spineButtons[activeService].focus();
}
spineButtons.forEach((button,i)=>{
  button.addEventListener('click',()=>openService(i));
  button.addEventListener('keydown',event=>{
    if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();openService(event.key==='Home'?0:event.key==='End'?services.length-1:i+(event.key==='ArrowRight'?1:-1),true);
    }
  });
});
new ResizeObserver(measurePanels).observe($('.spines'));

const dialog=$<HTMLDialogElement>('#case-dialog');
const dialogBody=$('.dialog-body',dialog),tablist=$('.case-tabs',dialog);
let caseSource:HTMLElement|undefined;
let caseList:HTMLElement|undefined;
let returnFocus:HTMLElement|undefined;
let selectedCase=0;
function pauseAll(reset=false){all<HTMLVideoElement>('video').forEach(video=>{video.pause();if(reset&&video.readyState)video.currentTime=0;});}
function chooseCase(index:number,focus=false){
  if(!caseList)return;
  const cases=all<HTMLElement>('.case-page',caseList);selectedCase=(index+cases.length)%cases.length;
  pauseAll();
  all<HTMLButtonElement>('[role=tab]',tablist).forEach((tab,i)=>{const active=i===selectedCase;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus();});
  cases.forEach((page,i)=>page.hidden=i!==selectedCase);
  dialog.scrollTop=0;
  if(!reduced.matches){const stamp=$('.stamp',cases[selectedCase]);stamp.animate([{transform:'scale(1.4)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:160,easing:'ease-out'});}
}
function openCases(service:string,opener:HTMLElement){
  const i=c.services.findIndex(s=>s.id===service);if(i<0)return;
  if(caseList)restoreCases(false);
  returnFocus=opener;caseSource=services[i];caseList=$<HTMLElement>(`.case-list[data-cases="${service}"]`,caseSource);
  dialogBody.append(caseList);$('#dialog-title').textContent=c.services[i].name;
  tablist.replaceChildren();
  c.services[i].cases.forEach((item,index)=>{
    const tab=document.createElement('button');tab.type='button';tab.role='tab';tab.id=`tab-${item.id}`;tab.textContent=item.title;tab.setAttribute('aria-controls',`case-${item.id}`);
    const panel=$<HTMLElement>(`#case-${item.id}`,caseList);panel.role='tabpanel';panel.setAttribute('aria-labelledby',tab.id);
    tab.addEventListener('click',()=>chooseCase(index));
    tab.addEventListener('keydown',event=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();chooseCase(event.key==='Home'?0:event.key==='End'?c.services[i].cases.length-1:index+(event.key==='ArrowRight'?1:-1),true);}});
    tablist.append(tab);
  });
  chooseCase(0);dialog.showModal();$('.dialog-close',dialog).focus();
}
all<HTMLAnchorElement>('.open-case').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();openCases(link.dataset.caseService!,link)}));
function restoreCases(focus=true){
  pauseAll(true);
  if(caseList&&caseSource){all<HTMLElement>('.case-page',caseList).forEach(page=>{page.hidden=false;page.setAttribute('role','article');page.setAttribute('aria-labelledby',`title-${page.id.slice(5)}`)});caseSource.append(caseList);}
  tablist.replaceChildren();caseList=undefined;caseSource=undefined;if(focus)returnFocus?.focus();
}
function closeCase(){dialog.close();restoreCases();}
$('.dialog-close',dialog).addEventListener('click',closeCase);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeCase()});
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeCase();}});
dialog.addEventListener('close',()=>{if(!dialog.open&&caseList)restoreCases()});
all<HTMLVideoElement>('video').forEach(video=>{
  const wrapper=video.closest<HTMLElement>('.video-wrap')!,button=$<HTMLButtonElement>('.video-start',wrapper);
  button.addEventListener('click',()=>{
    if(!video.getAttribute('src'))video.src=video.dataset.src!;
    if(video.closest('.with-sound')){video.muted=false;video.volume=1;}
    video.play().then(()=>{wrapper.classList.add('is-playing');video.focus();}).catch(()=>{wrapper.classList.remove('is-playing');});
  });
  video.addEventListener('play',()=>{all<HTMLVideoElement>('video').forEach(other=>{if(other!==video)other.pause()});wrapper.classList.add('is-playing');});
});

const tag=$<HTMLButtonElement>('#phone-tag'),problemCard=$('#problem-card');
let tagClicked=false,tagKick=performance.now();
function closeProblem(){problemCard.hidden=true;tag.setAttribute('aria-expanded','false');}
tag.addEventListener('click',()=>{tagClicked=true;tagKick=performance.now();problemCard.hidden=!problemCard.hidden;tag.setAttribute('aria-expanded',String(!problemCard.hidden));if(!problemCard.hidden){ring();$('a',problemCard).focus();}});
$('.card-close').addEventListener('click',()=>{closeProblem();tag.focus()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!problemCard.hidden){closeProblem();tag.focus()}});
all<HTMLAnchorElement>('#problem-card a').forEach(link=>link.addEventListener('click',()=>{
  closeProblem();if(link.dataset.service){openService(c.services.findIndex(s=>s.id===link.dataset.service));setTimeout(()=>spineButtons[activeService].focus({preventScroll:true}),reduced.matches?0:650)}else if(c.contact.resume){setTimeout(()=>$('#resume').focus({preventScroll:true}),100);}
}));
const star=$<HTMLAnchorElement>('.star-contact'),starHint=$('.star-hint');
const touchContact=matchMedia('(hover: none) and (pointer: coarse)');
function syncStar(){
  const calls=touchContact.matches;
  star.href=calls?`tel:${c.contact.phone}`:c.contact.whatsapp;
  starHint.textContent=calls?c.directory.starHint:c.directory.starDesktopHint;
  star.setAttribute('aria-label',`${c.directory.star} ${calls?c.directory.starCallLabel:c.directory.starDesktopLabel}`);
  if(calls){star.removeAttribute('target');star.removeAttribute('rel');}
  else{star.target='_blank';star.rel='noopener noreferrer';}
}
syncStar();touchContact.addEventListener('change',syncStar);
const form=$<HTMLFormElement>('#contact-form');
form?.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(form);
  const name=String(data.get('name')||''),reply=String(data.get('reply')||''),trouble=String(data.get('body')||'');
  const body=`${name}\n${reply}\n\n${trouble}`;
  location.href=`mailto:${c.contact.email}?subject=${encodeURIComponent(c.ui.mailSubject)}&body=${encodeURIComponent(body)}`;
  $('#form-status').textContent=c.call.form.status;
});

const television=$('.television'),channels=all<HTMLElement>('.channel'),channelButtons=all<HTMLButtonElement>('[data-tune]');
let activeChannel=0,staticUntil=0,tuneTimer:ReturnType<typeof setTimeout>|undefined;
function tune(index:number,animate=true){
  activeChannel=(index+channels.length)%channels.length;
  if(tuneTimer)clearTimeout(tuneTimer);
  all<HTMLVideoElement>('video',television).forEach(video=>video.pause());
  channelButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===activeChannel)));
  const showChannel=()=>{
    channels.forEach((channel,i)=>{const active=i===activeChannel;channel.classList.toggle('is-current',active);channel.hidden=!active;});
    $('#current-channel').textContent=String(c.channels[activeChannel].number);
    $('.tv-screen').dataset.current=String(c.channels[activeChannel].number);
    $('.tv-screen-inner').scrollTop=0;
  };
  if(animate&&!reduced.matches){staticUntil=performance.now()+200;wake();tuneTimer=setTimeout(showChannel,200);}
  else{staticUntil=0;showChannel();}
}
function pressRemote(button:HTMLButtonElement){button.classList.add('is-pressing');setTimeout(()=>button.classList.remove('is-pressing'),160);}
channelButtons.forEach(button=>button.addEventListener('click',()=>{pressRemote(button);tune(Number(button.dataset.tune))}));
all<HTMLButtonElement>('[data-channel-step]').forEach(button=>button.addEventListener('click',()=>{pressRemote(button);tune(activeChannel+Number(button.dataset.channelStep))}));
$('.tv-knob-next').addEventListener('click',()=>tune(activeChannel+1));
$('.tv-knob-prev').addEventListener('click',()=>tune(activeChannel-1));
television.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();tune(activeChannel+(event.key==='ArrowRight'?1:-1))}});
$('.remote').addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();tune(activeChannel+(event.key==='ArrowRight'?1:-1))}});
let swipeX=0;
television.addEventListener('touchstart',event=>{swipeX=event.changedTouches[0].clientX;},{passive:true});
television.addEventListener('touchend',event=>{const dx=event.changedTouches[0].clientX-swipeX;if(Math.abs(dx)>45)tune(activeChannel+(dx<0?1:-1));},{passive:true});

// One shared animation loop, paused while the document is hidden. Off-screen parts do no work.
const hero=$('.hero'),office=$('.about'),contact=$('.contact'),tools=$('.directory'),why=$('.services');
const onScreen=new Set<Element>();
let receiverKick=0,officeKick=0,paperKick=0;
const visited=new Set<Element>();
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.isIntersecting){onScreen.add(entry.target);if(!visited.has(entry.target)){visited.add(entry.target);if(entry.target===contact)receiverKick=performance.now();if(entry.target===office)officeKick=performance.now();if(entry.target===tools)paperKick=performance.now();}}
    else onScreen.delete(entry.target);
  }
  wake();
},{threshold:.05});
for(const part of [hero,office,contact,television,tools,why])observer.observe(part);
const phone=$('.hanging-phone');
phone.addEventListener('pointerenter',()=>{receiverKick=performance.now();wake()});
phone.addEventListener('pointerdown',()=>{receiverKick=performance.now();wake()});
const receiver=$('.receiver-link');
receiver.addEventListener('click',()=>{receiverKick=performance.now();wake()});
const blink=$('.blink'),headlights=$('.headlight-flash'),papers=all<HTMLElement>('.falling-papers i');
const introCanvas=$<HTMLCanvasElement>('.intro-static'),tvCanvas=$<HTMLCanvasElement>('.tv-static');
let firstVisit=storage.get('v-visited')!=='yes';storage.set('v-visited','yes');
const start=performance.now();let nextBlink=start+4500,blinkUntil=0,lastTime=0,frame=0;
function noise(canvas:HTMLCanvasElement){
  if(canvas.width!==100){canvas.width=100;canvas.height=60;}
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const data=ctx.createImageData(100,60);
  for(let i=0;i<data.data.length;i+=4){const grey=95+Math.random()*55;data.data[i]=grey;data.data[i+1]=grey;data.data[i+2]=grey;data.data[i+3]=255;}
  ctx.putImageData(data,0,0);
}
function tick(now:number){
  frame=0;
  if(document.hidden||!onScreen.size)return;
  const motion=!reduced.matches;
  if(onScreen.has(hero)){
    if(motion){
      if(now>=nextBlink){blinkUntil=now+140;nextBlink=now+4000+Math.random()*3000;}
      blink.style.opacity=now<blinkUntil?'1':'0';
      if(!tagClicked&&now-tagKick>=8000)tagKick=now;
      const elapsed=(now-tagKick)/1000;
      tag.style.transform=`rotate(${elapsed<2.5?3*Math.exp(-elapsed*1.6)*Math.sin(elapsed*9):0}deg)`;
      const age=now-start;
      if(firstVisit&&age<1200){
        introCanvas.style.opacity=age<250?'.22':String(Math.max(0,.16*(1-(age-250)/350)));
        if(age<600&&now-lastTime>50)noise(introCanvas);
        const strip=$<SVGElement>('.logo-strip'),v=$<SVGElement>('.logo-v');
        strip.style.opacity=age<500?'0':'1';strip.style.translate=age>=500&&age<650?`0 ${-7*(1-(age-500)/150)}px`:'0 0';
        v.style.opacity=age<750?'0':'1';v.style.translate=age>=750&&age<900?`${4*Math.sin((age-750)*.1)*(1-(age-750)/150)}px 0`:'0 0';
      }else{firstVisit=false;introCanvas.style.opacity='0';}
    }else{blink.style.opacity='0';tag.style.transform='none';introCanvas.style.opacity='0';}
  }
  if(motion&&onScreen.has(contact)&&receiverKick){const t=(now-receiverKick)/1000;const angle=t<7?14*Math.exp(-t*.65)*Math.cos(2*Math.PI*t/2.4):0;phone.style.transform=`rotate(${angle}deg)`;}
  if(motion&&onScreen.has(office)&&officeKick){const t=now-officeKick;headlights.style.opacity=t<400?(t>100&&t<160?'.035':'.09'):'0';}
  if(motion&&onScreen.has(tools)&&paperKick){const t=Math.min(1,(now-paperKick)/950);papers.forEach((paper,i)=>{paper.style.transform=`translate(${Math.sin(t*3+i)*12}px,${t*45}px) rotate(${t*(i%2?-12:14)}deg)`});}
  if(onScreen.has(television)){tvCanvas.style.opacity=motion&&now<staticUntil?'.45':'0';if(motion&&now<staticUntil&&now-lastTime>40)noise(tvCanvas);}
  if(now-lastTime>40)lastTime=now;
  frame=requestAnimationFrame(tick);
}
function wake(){if(!frame&&!document.hidden&&onScreen.size)frame=requestAnimationFrame(tick);}
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;pauseAll();}else wake();});
reduced.addEventListener('change',()=>{if(reduced.matches){phone.style.transform='none';tag.style.transform='none';papers.forEach(p=>p.style.transform='none');headlights.style.opacity='0';introCanvas.style.opacity='0';tvCanvas.style.opacity='0';}wake();});
// Client messages: two moving rows, and a large view with arrows.
const reviewDialog=document.querySelector<HTMLDialogElement>('#review-dialog');
if(reviewDialog){
  const large=$<HTMLImageElement>('.review-large',reviewDialog),shots=all<HTMLButtonElement>('.review-shot'),rows=$('.review-rows');
  let current=0,opener:HTMLElement|null=null,startX=0;
  const showReview=(i:number)=>{
    current=(i+c.reviews.length)%c.reviews.length;
    const source=shots.find(s=>Number(s.dataset.review)===current)!.querySelector('img')!;
    const review=c.reviews[current];
    large.src=source.src;large.alt=review.alt;large.width=review.width;large.height=review.height;
    large.style.setProperty('--real-width',`${review.width}px`);
  };
  shots.forEach(s=>s.addEventListener('click',()=>{opener=s;showReview(Number(s.dataset.review));rows.classList.add('is-paused');reviewDialog.showModal();}));
  $('.review-previous',reviewDialog).addEventListener('click',()=>showReview(current-1));
  $('.review-next',reviewDialog).addEventListener('click',()=>showReview(current+1));
  $('.review-close',reviewDialog).addEventListener('click',()=>reviewDialog.close());
  reviewDialog.addEventListener('click',event=>{if(event.target===reviewDialog)reviewDialog.close();});
  reviewDialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showReview(current-1);}if(event.key==='ArrowRight'){event.preventDefault();showReview(current+1);}});
  reviewDialog.addEventListener('pointerdown',event=>{startX=event.clientX;});
  reviewDialog.addEventListener('pointerup',event=>{const moved=event.clientX-startX;if(event.pointerType!=='mouse'&&Math.abs(moved)>45)showReview(current+(moved<0?1:-1));});
  reviewDialog.addEventListener('close',()=>{rows.classList.remove('is-paused');opener?.focus({preventScroll:true});});
}
const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){all<HTMLAnchorElement>('.side-rail a').forEach(a=>{if(a.hash===`#${entry.target.id}`)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});}},{rootMargin:'-20% 0px -50% 0px'});
all('main>section').forEach(s=>sectionObserver.observe(s));
$('#year').textContent=String(new Date().getFullYear());
root.classList.add('enhanced');
openService(0);measurePanels();tune(0,false);
