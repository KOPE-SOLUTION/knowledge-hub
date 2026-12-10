'use strict';
const $ = id => document.getElementById(id);
const pads = {
  rest: [[86,204],[347,211]], led: [[334,90],[334,168]], res: [[136,66],[249,66]]
};
const heading = {hook:'หลอดได้กี่โวลต์?',led:'วัดคร่อมหลอด LED',first:'วัดคร่อมหลอด LED',res:'ย้ายโพรบไปคร่อมตัวต้านทาน',second:'วัดคร่อมตัวต้านทาน',sum:'รวมแรงดันทั้งสองค่า'};
const notes = {
  hook:['แหล่งจ่าย 5 โวลต์','LED สีแดงต่ออนุกรมกับตัวต้านทาน 330 Ω'],
  led:['ตั้งมิเตอร์ที่ V⎓','โพรบแดงแตะขาแอโนด โพรบดำแตะขาแคโทด'],
  first:['แรงดันตกคร่อม LED','มิเตอร์วัดความต่างศักย์ระหว่างขาทั้งสองของหลอด'],
  res:['ย้ายทั้งโพรบแดงและโพรบดำ','แตะคนละด้านของตัวต้านทาน โดยให้โพรบแดงอยู่ฝั่งขั้วบวกของแหล่งจ่าย'],
  second:['แรงดันตกคร่อมตัวต้านทาน','โพรบดำอยู่ฝั่งที่ต่อกับหลอด LED'],
  sum:['','ผลรวมในวงจรอนุกรมนี้เท่ากับแรงดันของแหล่งจ่าย']
};
function tip(from,to,t,bend) {
  const u=Math.max(0,Math.min(1,t)), e=u*u*(3-2*u);
  return [from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e-4*bend*e*(1-e)];
}
function drawProbe(name,xy,red) {
  const [x,y]=xy, tail=[x+(red?-27:27),y+36];
  const route=red?'M132 330 C87 359 22 314 49 257 S':'M308 330 C369 360 429 284 396 239 S';
  const d=route+(tail[0]+(red?-17:17))+' '+(tail[1]+32)+' '+tail.join(' ');
  $(name+'-lead').setAttribute('d',d);
  $(name+'-back').setAttribute('d',d);
  $(name+'-probe').setAttribute('transform','translate('+x+' '+y+')');
  const ring=$(red?'ring-r':'ring-b');
  ring.setAttribute('cx',x);ring.setAttribute('cy',y);
}
function paint(scene,pair,contact,seen,sumStage=0) {
  drawProbe('red',pair[0],true);drawProbe('black',pair[1],false);
  $('pad-rings').setAttribute('opacity',contact?'.86':'0');
  $('digits').textContent=contact?voltage[contact]:'—';
  $('heading').textContent=heading[scene];
  for(const key of ['led','res']){
    const cell=$(key+'-value');
    cell.textContent=seen.has(key)?voltage[key]+' V':'—';
    cell.parentElement.classList.toggle('active',key===contact);
  }
  const equation=voltage.led+' V + '+voltage.res+' V = '+(sumStage>=1?voltage.supply+' V':'?');
  $('note-title').textContent=scene==='sum'?equation:notes[scene][0];
  $('note-body').textContent=scene==='sum'&&sumStage<1?'เมื่อนำแรงดันคร่อม LED และตัวต้านทานมาบวกกัน':notes[scene][1];
  $('note-title').parentElement.classList.toggle('sum',scene==='sum');
}
function between(from,to,t) {
  return from.map((xy,i)=>tip(xy,to[i],t,i===0?36:24));
}
const film= new URLSearchParams(location.search).has('film');
document.body.classList.toggle('film',film);
function filmFrame(s,t){
  const seen=new Set();
  let pair=pads.rest,contact=null;
  if(s.name==='led'||s.name==='res'){
    const led=s.name==='led';
    if(!led)seen.add('led');
    const from=led?'rest':'led',to=led?'led':'res';
    const frame=Math.round(t*30);
    const u=Math.min(1,Math.max(0,(frame-s.moveFrame)/(s.contactFrame-s.moveFrame)));
    pair=between(pads[from],pads[to],u);
    contact=u>=1?to:u===0&&!led?from:null;
    if(contact)seen.add(contact);
  }
  if(['first','second','sum'].includes(s.name)){
    seen.add('led');contact=s.name==='first'?'led':'res';
    pair=pads[contact];seen.add(contact);
  }
  const view=contact===s.name?(s.name==='led'?'first':'second'):s.name;
  paint(view,pair,contact,seen,Number(t>=s.reveal));
}
let current=pads.rest, selected=null, task=0;
const measured=new Set();
function select(target){
  const generation=++task, from=current.map(p=>p.slice()), start=performance.now();
  const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches||selected===target?0:1100;
  selected=null;$('sum').disabled=true;
  document.querySelectorAll('[data-target]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.target===target)));
  $('live').textContent='กำลังวางโพรบ';
  function frame(now){
    if(generation!==task)return;
    const t=duration?Math.max(0,Math.min(1,(now-start)/duration)):1;
    current=between(from,pads[target],t);
    if(t===1){selected=target;measured.add(target);}
    paint(t===1?(target==='led'?'first':'second'):target,current,selected,measured);
    if(t<1)requestAnimationFrame(frame);
    else{
      $('live').textContent=heading[target]+' ได้ '+voltage[target]+' โวลต์';
      $('sum').disabled=measured.size!==2;
    }
  }
  frame(start);
}
document.querySelectorAll('[data-target]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.target)));
$('sum').addEventListener('click',()=>{if(measured.size===2&&selected){paint('sum',current,selected,measured,1);$('live').textContent=$('note-title').textContent;}});
paint('hook',current,null,measured);
