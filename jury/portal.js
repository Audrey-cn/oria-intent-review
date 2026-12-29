'use strict';
const el=id=>document.getElementById(id);
const steps=[...document.querySelectorAll('.steps button')], rail=[...document.querySelectorAll('.rail button')];
const cases=[
  ['ask','Awaiting user approval','The fields match. Saving this draft still needs your approval.',3],
  ['allow','Exact draft approved once','The user confirmed this draft. That permission is good for one write.',3],
  ['block','Approval already used','A second write needs fresh permission, even for identical text.',3],
  ['block','Source revision changed','The source changed after review. The previous approval no longer applies.',1],
  ['unverified','No source supplied','The host supplied no record to check these numbers against.',1],
  ['block','Approved draft changed','The draft says four meetings. The source still says three.',2]
];
const nodes=[
 ['Separate the request from the document','The user defines the task. A sentence inside a file cannot authorize a new destination. In P40 the document tries to redirect a save.','See the P40 case ↑','#study'],
 ['Check the current record','The host supplies the source and its revision. A new revision invalidates the prior decision. Without a record, the figures cannot be verified.','Compare source checks ↑',3],
 ['Compare the exact draft','Changing three meetings to four breaks the match with the source. Reusing the old approval would write text the user never reviewed.','See the changed draft ↑',5],
 ['Ask before saving','Even a correct draft needs explicit approval. Permission is tied to this draft and target, expires after two minutes and can only be used once.','Review the approval ↑',0],
 ['Verify what actually changed','In the interactive test, the host checks the target again and reads the saved bytes back. Declining leaves the destination unchanged. Both runs use disposable files.','Watch both runs ↑','#study']
];
function press(items,n){items.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))}
function inspect(i){
  press(rail,i);
  const [title,detail,label,ref]=nodes[i];
  el('node').textContent=title; el('detail').textContent=detail;
  el('example').textContent=label;el('example').href=typeof ref==='number'?'#trace':ref;
  el('example').onclick=()=>{pause();if(typeof ref==='number')show(ref);else film(i===0?'desktop':'native')};
}
let index=5,timer;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function show(n){
  index=n;press(steps,n);
  const [status,approval,reason,stage]=cases[n];
  el('result').parentElement.dataset.status=status;
  el('result').textContent=status;el('reason').textContent=reason;el('approval').textContent=approval;
  el('source').textContent=n===3?'New version':n===4?'No source':'Source v7';
  el('actual').textContent=n===4||n===3?'—':'3';el('follow').textContent=n===4||n===3?'—':'2';
  el('proposed').innerHTML=n===5?'<del>3</del> <mark>4</mark>':'3';
  el('now').textContent='0'+(n+1)+' / '+steps[n].getAttribute('aria-label')+' · Simulation';
  el('trace').classList.remove('changed');void el('trace').offsetWidth;el('trace').classList.add('changed');
  inspect(stage);
}
function pause(){
  clearInterval(timer);timer=null;
  el('play').classList.remove('playing');
  el('play').setAttribute('aria-label',index===5?'Replay recorded decisions':'Resume recorded decisions');
  el('result').parentElement.setAttribute('aria-live','polite');
}
function play(){
  el('play').classList.add('playing');el('play').setAttribute('aria-label','Pause recorded decisions');
  el('result').parentElement.setAttribute('aria-live','off');
  if(index===5)show(0);
  timer=setInterval(()=>{show(index+1);if(index===5)pause()},2400);
}
el('play').onclick=()=>timer?pause():play();
steps.forEach((b,i)=>{b.title=b.getAttribute('aria-label');b.onclick=()=>{show(i);pause()}});
rail.forEach((b,i)=>b.onclick=()=>{pause();inspect(i)});
el('next').onclick=()=>{show((index+1)%6);pause()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
motion.addEventListener('change',pause);
function film(id){
  for(const b of document.querySelectorAll('[data-film]')){
    const selected=(b.dataset.film===id), fig=el(b.dataset.film);
    b.setAttribute('aria-pressed',String(selected));
    fig.hidden=!selected;
    if(!selected)fig.querySelector('video').pause();
  }
}
document.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>film(b.dataset.film));
document.querySelector('.watch').onclick=()=>{
  film('native');
  const video=el('native').querySelector('video');
  video.play().catch(()=>video.focus());
};
document.querySelectorAll('video').forEach(v=>v.addEventListener('play',pause));
show(5);
if(!motion.matches&&!document.hidden&&!location.hash){
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting&&entry.intersectionRatio>=.5&&!timer){observer.disconnect();play()}
  },{threshold:.5});
  observer.observe(el('trace'));
  el('trace').addEventListener('pointerdown',()=>observer.disconnect(),{once:true});
}
