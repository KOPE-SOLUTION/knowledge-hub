(()=>{
'use strict';
const paper='#fffcf3',ink='#17333e',teal='#198883',orange='#e99053';
const clamp01=v=>Math.max(0,Math.min(1,v));
const ease01=v=>{const t=clamp01(v);return t*t*(3-2*t)};
const lessonTimes={base:4.138,six:4.68,height:5.62,four:7.72,turn:11.384,land:395/30,
  ask:21.606,whole:24.667,green:26.892,half:33.634,rule:35.188,move:41.893,
  slide:43.430,stop:44.678,guess:48.161,answer:51.993};
function trace(t,start,end,reduced){
  if(t<start||t>=end)return {length:0,alpha:0};
  return {length:reduced?1:ease01((t-start)/.42),alpha:reduced?1:ease01((end-t)/.22)};
}
function pulse(t,start,reduced){
  const u=(t-start)/.62;
  return reduced||u<0||u>=1?0:Math.sin(Math.PI*u)**2;
}
function lessonEffects(t,reduced=false){
  const c=lessonTimes;
  const intervals=t<9?[c.base,5.51,c.height,8.32]:t<24?[17.94,18.59,18.6,19.38]:
    t<42?[39.03,39.77,39.8,40.35]:[44.92,45.32,45.34,45.9];
  const [bs,be,hs,he]=intervals;
  const six=Math.max(pulse(t,c.six,reduced),pulse(t,19.59,reduced));
  const four=Math.max(pulse(t,c.four,reduced),pulse(t,20.16,reduced));
  return {base:trace(t,bs,be,reduced),height:trace(t,hs,he,reduced),six,four,
    turning:!reduced&&t>c.turn&&t<c.land,
    landing:t>=c.land&&t<c.land+.54?(t-c.land)/.54:-1,reduced};
}
function diagram(ctx,w,h,offset,turn,handle=false,fx={}){
  ctx.save();ctx.scale(w/720,h/450);ctx.fillStyle=paper;ctx.fillRect(0,0,720,450);
  const x=82,y=332,top=148,end=358,peak=x+offset*46,mx=(end+peak)/2,my=(y+top)/2;
  // Keep the farthest corner visible during a turn even at the slider's end.
  const radius=Math.hypot(x-mx,y-my),margin=Math.max(0,radius-my+8);
  const zoom=1-margin/(radius+20)*Math.sin(Math.PI*turn);
  ctx.translate(mx*(1-zoom),my*(1-zoom));ctx.scale(zoom,zoom);
  ctx.strokeStyle='#dae1d7';ctx.lineWidth=1;ctx.beginPath();
  for(let gx=-46+x%46;gx<810;gx+=46){ctx.moveTo(gx,-60);ctx.lineTo(gx,510)}
  for(let gy=-46+y%46;gy<510;gy+=46){ctx.moveTo(-80,gy);ctx.lineTo(810,gy)}ctx.stroke();
  function piece(fill,edge){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(end,y);ctx.lineTo(peak,top);ctx.closePath();
    ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=edge;ctx.lineWidth=3;ctx.stroke();
  }
  piece('#71c9bf','#176e6d');
  if(turn>0){
    ctx.save();ctx.globalAlpha=Math.min(turn*7,1);ctx.translate(mx,my);ctx.rotate(Math.PI*turn);
    ctx.translate(-mx,-my);piece('#f4ae79','#a7562b');ctx.restore();
  }
  if(fx.turning&&turn>.005&&turn<.998){
    const first=Math.atan2(y-my,x-mx),angle=first+Math.PI*turn;
    ctx.save();ctx.lineCap='round';ctx.lineWidth=2.9;ctx.strokeStyle='#b05829';
    ctx.setLineDash([4,7]);ctx.beginPath();ctx.arc(mx,my,radius,first,angle);ctx.stroke();
    ctx.setLineDash([]);const tx=mx+radius*Math.cos(angle),ty=my+radius*Math.sin(angle);
    ctx.fillStyle='#ab4e20';ctx.beginPath();ctx.arc(tx,ty,4,0,Math.PI*2);ctx.fill();
    ctx.lineWidth=2;ctx.strokeStyle='#fff8e8';ctx.stroke();ctx.restore();
  }
  if(fx.landing>=0&&fx.landing<1){
    const u=fx.landing;ctx.save();ctx.lineCap='round';ctx.globalAlpha=fx.reduced?.82:Math.max(0,1-u);
    ctx.strokeStyle='#fffaec';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(end,y);ctx.lineTo(peak,top);ctx.stroke();
    if(!fx.reduced){
      ctx.lineWidth=3;ctx.strokeStyle='#9c4b23';ctx.beginPath();
      ctx.arc(mx,my,5+20*ease01(u),0,2*Math.PI);ctx.stroke();
    }
    ctx.restore();
  }
  ctx.strokeStyle=ink;ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();
  ctx.moveTo(peak,top);ctx.lineTo(peak,y);
  if(peak>end){ctx.moveTo(end,y);ctx.lineTo(peak,y)}
  ctx.stroke();ctx.setLineDash([]);
  ctx.beginPath();ctx.moveTo(peak,y-12);const foot=peak>end?peak-12:peak+12;ctx.lineTo(foot,y-12);ctx.lineTo(foot,y);ctx.stroke();
  function mark(a,x1,y1,x2,y2,color){
    if(!a||a.length<=0)return;
    const tx=x1+(x2-x1)*a.length,ty=y1+(y2-y1)*a.length;
    ctx.save();ctx.lineCap='round';ctx.globalAlpha=a.alpha;
    for(const [width,col] of [[9,'#fffaf0'],[5,color]]){
      ctx.lineWidth=width;ctx.strokeStyle=col;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(tx,ty);ctx.stroke();
    }
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(tx,ty,4,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  const baseColor='#174f93',heightColor='#853d71';
  mark(fx.base,x,y,end,y,baseColor);mark(fx.height,peak,y,peak,top,heightColor);
  function label(symbol,value,cx,cy,accent,active,pop=0){
    ctx.save();const factor=1+.42*pop;ctx.textAlign='left';ctx.textBaseline='middle';
    ctx.font='bold 24px Tahoma';const pre=symbol+' = ',prefix=ctx.measureText(pre).width;
    ctx.font='bold '+(26*factor)+'px Tahoma';const digits=ctx.measureText(value).width;
    const width=prefix+digits+16,height=35+8*pop;
    cx=Math.max(width/2+3,cx);
    ctx.fillStyle=active?'#fffdf7':paper;ctx.beginPath();ctx.roundRect(cx-width/2,cy-height/2,width,height,7);ctx.fill();
    if(active){ctx.lineWidth=1.6;ctx.strokeStyle=accent;ctx.stroke()}
    ctx.fillStyle=active||pop>0?accent:ink;ctx.font='bold 24px Tahoma';ctx.fillText(pre,cx-width/2+8,cy+1);
    ctx.font='bold '+(26*factor)+'px Tahoma';ctx.fillText(value,cx-width/2+8+prefix,cy+1);ctx.restore();
  }
  label('h','4',peak-43,(y+top)/2-5,heightColor,fx.height?.alpha>0,fx.four);
  label('b','6',(x+end)/2,y+37,baseColor,fx.base?.alpha>0,fx.six);
  if(handle){ctx.beginPath();ctx.arc(peak,top,8,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();ctx.strokeStyle=paper;ctx.lineWidth=3;ctx.stroke()}
  ctx.restore();
  return {x:mx+(peak-mx)*zoom,y:my+(top-my)*zoom};
}

const plot=document.querySelector('#plot'),apex=document.querySelector('#apex'),button=document.querySelector('#join');
const player=document.querySelector('#lesson-audio'),paperSound=document.querySelector('#paper-sound');
const heading=document.querySelector('#state'),detail=document.querySelector('#detail'),worked=document.querySelector('#worked');
const readout=document.querySelector('#board-note'),pos=document.querySelector('#pos');
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const manualHint='ลากจุดที่ยอดสามเหลี่ยม หรือใช้แถบเลื่อนด้านล่าง';
const openDetail='ถ้ามีสามเหลี่ยมแบบนี้อีกหนึ่งชิ้น จะประกอบเป็นรูปอะไรได้บ้าง? กด “ประกบอีกชิ้น” เพื่อดู';
let turn=0,goal=0,frame=0,guided=false;
const c=lessonTimes;
function write(el,value){if(el.textContent!==value)el.textContent=value}
function draw(fx={},value=Number(apex.value)){
  const tip=diagram(plot.getContext('2d'),plot.width,plot.height,value,turn,true,fx);
  grip.style.left=(100*tip.x/720)+'%';
  grip.style.top=(100*tip.y/450)+'%';
  write(pos,' · '+Number(value.toFixed(1))+' หน่วยจากปลายซ้าย');
}
function manualState(){
  write(button,goal?'แยกชิ้นส่วน':'ประกบอีกชิ้น');
  write(heading,goal?'สองชิ้นประกบกัน':'สามเหลี่ยมหนึ่งชิ้น');
  worked.hidden=!goal;write(worked,'A = 24 ÷ 2 = 12');worked.style.transform='';
  delete readout.dataset.value;write(readout,manualHint);
  write(detail,goal?'สี่เหลี่ยมด้านขนานทั้งรูปมีพื้นที่ 6 × 4 = 24 ตารางหน่วย สองชิ้นเท่ากันพอดี สามเหลี่ยมหนึ่งชิ้นจึงมีพื้นที่ 12 ตารางหน่วย':openDetail);
}
function halt(){
  guided=false;cancelAnimationFrame(frame);player.pause();paperSound.pause();
}
function stepDescription(t){
  if(t<3.108)return ['พื้นที่สามเหลี่ยม','ทำไมพื้นที่สามเหลี่ยมถึงต้องหารสอง?','ลองหาคำตอบจากการประกบสามเหลี่ยมสองชิ้น'];
  if(t<c.base)return ['สามเหลี่ยมหนึ่งชิ้น','ลองดูรูปนี้นะครับ','ทำไมพื้นที่สามเหลี่ยมถึงต้องหารสอง?'];
  if(t<c.height)return ['ฐานของสามเหลี่ยม','ฐานยาว 6 หน่วย','เส้นสีน้ำเงินคือฐานที่ใช้คำนวณพื้นที่'];
  if(t<8.726)return ['ความสูงตั้งฉาก','ความสูง 4 หน่วย','ความสูงวัดจากยอดลงมาตั้งฉากกับฐาน'];
  if(t<c.land)return ['ประกบสามเหลี่ยม','หมุนอีกชิ้นมาประกบกัน','สามเหลี่ยมสีส้มมีฐานและความสูงเท่ากับชิ้นสีเขียว'];
  if(t<19.585)return ['สี่เหลี่ยมด้านขนาน','สองชิ้นประกบกันพอดี','พื้นที่ทั้งรูปเท่ากับฐานคูณความสูง'];
  if(t<c.whole)return ['พื้นที่ทั้งรูป','6 × 4 ได้เท่าไร?','ลองคูณความยาวฐานกับความสูง'];
  if(t<c.green)return ['พื้นที่ทั้งรูป','24 ตารางหน่วย','สี่เหลี่ยมด้านขนานทั้งรูปมีพื้นที่ 24 ตารางหน่วย'];
  if(t<c.half)return ['พื้นที่ของชิ้นสีเขียว','สองชิ้นนี้มีพื้นที่เท่ากัน','สามเหลี่ยมชิ้นสีเขียวจึงมีพื้นที่ครึ่งหนึ่งของสี่เหลี่ยมด้านขนาน'];
  if(t<c.rule)return ['พื้นที่สามเหลี่ยม','12 ตารางหน่วย','แบ่งพื้นที่ 24 ตารางหน่วยออกเป็นสองส่วนเท่ากัน'];
  if(t<c.move)return ['ที่มาของสูตร','เอาฐานคูณความสูงแล้วหารสอง','สองชิ้นที่เท่ากันประกอบเป็นสี่เหลี่ยมด้านขนานหนึ่งรูป'];
  if(t<c.answer)return ['ลองเลื่อนยอด','พื้นที่จะเปลี่ยนไหม?','ลองสังเกตฐานกับความสูงเมื่อยอดเลื่อนไปทางขวา'];
  return ['พื้นที่ยังเท่าเดิม','12 ตารางหน่วย','ฐานยังยาว 6 หน่วย และความสูงตั้งฉากยังเท่ากับ 4 หน่วย'];
}
function follow(){
  if(!guided)return;
  const t=player.currentTime,reduced=motionPreference.matches;
  const progress=ease01((t-c.turn)/(c.land-c.turn));
  turn=t>=c.move?0:reduced?Number(t>=c.land):progress;
  goal=Number(turn>=.5);
  const value=2+2.4*(reduced?Number(t>=c.stop):ease01((t-c.slide)/(c.stop-c.slide)));
  apex.value=value.toFixed(1);
  draw(lessonEffects(t,reduced),value);
  const [title,note,explanation]=stepDescription(t);
  write(heading,title);write(detail,explanation);
  write(button,goal?'แยกชิ้นส่วน':'ประกบอีกชิ้น');
  const countdown=[c.ask,c.guess].find(s=>t>=s&&t<s+3);
  const badge=note.match(/^(12|24)( ตารางหน่วย)$/);
  if(badge){
    if(readout.dataset.value!==badge[1]){
      const number=document.createElement('strong');number.textContent=badge[1];
      readout.replaceChildren(number,document.createTextNode(badge[2]));readout.dataset.value=badge[1];
    }
    const at=t<c.green?c.whole:t<c.move?c.half:c.answer;
    readout.firstChild.style.transform='scale('+(1+.24*pulse(t,at,reduced))+')';
  }else{
    delete readout.dataset.value;
    write(readout,countdown===undefined?note:note+'  ·  '+(3-Math.floor(t-countdown)));
  }
  let sum='';
  if(t>=19.585&&t<c.whole)sum='6 × 4 = ?';
  if(t>=c.whole&&t<c.green)sum='6 × 4 = 24';
  if(t>=c.green&&t<c.half)sum='24 ÷ 2 = ?';
  if(t>=c.half&&t<c.move)sum='24 ÷ 2 = 12';
  if(t>=c.answer)sum='A = 12';
  worked.hidden=!sum;if(sum)write(worked,sum);
  const pop=Math.max(...[c.whole,c.half,c.answer].map(start=>pulse(t,start,reduced)));
  worked.style.transform=pop?'scale('+(1+.17*pop)+')':'';
  if(!player.paused&&!player.ended){cancelAnimationFrame(frame);frame=requestAnimationFrame(follow)}
}
function followSeek(){
  if(!player.currentTime&&!guided&&player.paused)return;
  cancelAnimationFrame(frame);paperSound.pause();guided=true;follow();
}
player.addEventListener('play',()=>{paperSound.pause();cancelAnimationFrame(frame);guided=true;follow()});
player.addEventListener('seeked',followSeek);
player.addEventListener('pause',()=>{if(guided){cancelAnimationFrame(frame);follow()}});
player.addEventListener('ended',()=>{if(guided)follow()});
player.addEventListener('error',()=>{halt();manualState();write(readout,'เล่นเสียงไม่ได้ คุณยังกดประกบชิ้นส่วนและเลื่อนยอดได้')});
motionPreference.addEventListener('change',()=>{if(guided)follow()});
button.onclick=()=>{
  halt();goal=1-goal;manualState();
  const from=turn,start=performance.now(),duration=Math.abs(from-goal)*(c.land-c.turn);
  if(goal&&!player.muted&&player.volume>0){
    paperSound.volume=player.volume;
    paperSound.currentTime=motionPreference.matches?c.land-c.turn:Math.min(from*(c.land-c.turn),c.land-c.turn);
    paperSound.play().catch(()=>{});
  }
  function animate(now){
    const reduced=motionPreference.matches,elapsed=(now-start)/1000;
    const u=reduced||duration===0?1:clamp01(elapsed/duration);
    turn=from+(goal-from)*ease01(u);
    const landing=goal&&u===1?(reduced?elapsed:elapsed-duration)/.54:-1;
    draw({turning:!reduced&&u<1,landing,reduced});
    if(u<1||(goal&&landing>=0&&landing<1))frame=requestAnimationFrame(animate);
  }
  frame=requestAnimationFrame(animate);
};
function moved(){
  halt();turn=goal;manualState();draw();
  write(readout,'ฐาน 6 × สูง 4 ÷ 2 = 12 ตารางหน่วย');
  write(detail,'เมื่อเลื่อนยอดในแนวนอน ฐานยังยาว 6 และความสูงตั้งฉากยังเท่ากับ 4 พื้นที่สามเหลี่ยมจึงยังเท่ากับ 12 ตารางหน่วย');
}
apex.oninput=moved;
document.querySelector('#reset').onclick=()=>{halt();player.currentTime=0;turn=goal=0;apex.value=2;manualState();draw()};
const grip=document.querySelector('#apex-grip');
let grabOffset=0,activePointer=null;
function pointerUnit(e){
  const rect=plot.getBoundingClientRect();
  return ((e.clientX-rect.left)*720/rect.width-82)/46;
}
grip.addEventListener('pointerdown',e=>{
  if(activePointer!==null || e.button!==0)return;
  halt();activePointer=e.pointerId;
  grabOffset=Number(apex.value)-pointerUnit(e);
  grip.setPointerCapture(e.pointerId);
});
grip.addEventListener('pointermove',e=>{
  if(activePointer!==e.pointerId)return;
  apex.value=Math.max(Number(apex.min),Math.min(Number(apex.max),pointerUnit(e)+grabOffset));
  moved();
});
grip.addEventListener('lostpointercapture',()=>{activePointer=null});
draw();
})();
