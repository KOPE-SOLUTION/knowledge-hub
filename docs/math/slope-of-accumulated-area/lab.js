(() => {
  function setup() {
    const root=document.querySelector('#motion17');
    if (!root || root.dataset.ready) return;
    const get=id=>root.querySelector('#'+id+'17');
    const set=(id,attrs)=>{
      for (const [key,value] of Object.entries(attrs)) get(id).setAttribute(key,value);
    };
    const text=(id,value)=>{ get(id).textContent=value; };
    const fmt=x=>String(Number(x.toFixed(4))).replace('-', '−');
    const point=(id,cx,cy)=>set(id,{cx,cy});
    function add(parent,tag,attrs,label) {
      const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
      for(const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
      if(label!=null) el.textContent=label;
      get(parent).appendChild(el);
    }
    const road=x=>33+49*x, T=t=>36+60*t, V=v=>82-17*v;
    for(let i=0;i<=6;i++){
      add('marks','circle',{cx:road(i),cy:39,r:2.5});
      add('marks','text',{x:road(i),y:61,'text-anchor':'middle'},i+' ม.');
    }
    for(let i=0;i<=5;i++){
      add('grid','path',{d:'M'+T(i)+' 9V119',stroke:'#dce5df'});
      add('grid','text',{x:T(i),y:134,'text-anchor':'middle'},i);
    }
    for(const v of [-2,0,2,4]){
      add('grid','path',{d:'M36 '+V(v)+'H336',stroke:'#dce5df'});
      add('grid','text',{x:28,y:V(v)+5,'text-anchor':'end'},(v>0?'+':'')+fmt(v));
    }
    const xAt=t=>t<=1.5 ? 4*t*t/3 : t<=3 ? 6-4*(3-t)**2/3 :
      t<=4 ? 6-(t-3)**2 : 4+(5-t)**2;
    const input=get('time');
    let X,Y;
    function axes(zoom){
      const lo=zoom?3.8:0, hi=zoom?4.6:5;
      X=t=>36+300*(t-lo)/(hi-lo);
      Y=x=>zoom?112-60*(x-4):112-16*x;
      get('axes').replaceChildren();
      for(const t of zoom?[3.8,4,4.1,4.3,4.5]:[0,1,2,3,4,5]){
        add('axes','path',{d:'M'+X(t)+' 9V112',stroke:'#dce5df'});
        add('axes','text',{x:X(t),y:130,'text-anchor':'middle',fill:t===4?'#155798':'#163b47'},fmt(t));
      }
      for(const x of zoom?[4,4.5,5,5.5]:[0,2,4,6]){
        add('axes','path',{d:'M36 '+Y(x)+'H336',stroke:'#dce5df'});
        add('axes','text',{x:29,y:Y(x)+5,'text-anchor':'end'},fmt(x));
      }
      add('axes','path',{d:'M36 6V112H343',stroke:'#31505b',fill:'none','stroke-width':1.6});
      add('axes','path',{d:'M36 '+Y(5)+'H'+X(4)+'V112',stroke:'#155798','stroke-dasharray':'3 4',fill:'none'});
      let d='';
      for(let i=0;i<=200;i++){
        const u=lo+(hi-lo)*i/200;
        d+=(i?'L':'M')+X(u)+' '+Y(xAt(u));
      }
      set('curve',{d});
      point('pointA',X(4),Y(5));
      set('labelA',{x:X(4)-5,y:Y(5)-12});
      text('range',zoom?'ขยาย 3.8–4.6 วิ':'เริ่มที่ 0 เมตร');
    }
    function draw() {
      const revealed=!get('answer').hidden;
      const h=(input.valueAsNumber-400)/100, t=4+h;
      // Between 4 and 5 s the velocity rises linearly from −2 to 0.
      const v=-2+2*h, dx=-2*h+h*h, x=5+dx, back=1-dx;
      const clock=t.toFixed(2)+' วิ';
      text('clock',clock);
      set('car',{transform:'translate('+road(x)+' 31)'});
      set('back',{d:'M327 39H'+road(x)});
      set('road',{'aria-label':'รถอยู่ที่ '+fmt(x)+' เมตร ทางขวาของจุดเริ่ม'});
      set('orange',{d:'M216 82L276 116V82Z'});
      set('extra',{d:h?'M276 82V116L'+T(t)+' '+V(v)+'V82Z':''});
      point('vdot',T(t),V(v));
      text('neg','−'+fmt(back)+' ม.');
      text('vTitle',revealed?'ที่ A  −2 ม./วินาที':'พื้นที่สะสม');
      text('area','6 − '+fmt(back)+' = '+fmt(x)+' เมตร');
      set('velocity',{'aria-label':'ที่ '+clock+' ความเร็ว '+fmt(v)+' เมตรต่อวินาที ตำแหน่ง '+fmt(x)+' เมตร'});
      for(const id of ['pointB','labelB']) set(id,{visibility:revealed&&h?'visible':'hidden'});
      set('triangle',{d:''}); set('line',{d:''});
      if(!revealed) return;
      text('timeLabel',h?'B · '+clock:'ถึงจุด A');
      input.setAttribute('aria-valuetext',h?'จุด B ที่ '+clock:'ที่จุด A เวลา 4 วินาที');
      root.querySelectorAll('[data-to]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.to===input.value)));
      const k=h?dx/h:-2;
      const segment=u=>X(u)+' '+Y(5+k*(u-4));
      set('line',{d:'M'+segment(3.82)+'L'+segment(4.5),'stroke-dasharray':h?'8 5':'none'});
      get('frac').hidden=!h;
      if(h) {
        point('pointB',X(t),Y(x));
        set('labelB',{x:X(t)+10,y:Y(x)-10});
        set('triangle',{d:'M'+X(4)+' '+Y(5)+'H'+X(t)+'V'+Y(x)+'Z'});
        text('kind','ความชันเส้นเชื่อม A–B · ความเร็วเฉลี่ย');
        text('dx',fmt(dx)); text('dt',fmt(h));
        text('slope','= '+fmt(k)+' ม./วินาที');
        text('note','จาก A ไป B ตำแหน่งลดลง '+fmt(-dx)+' เมตร ใน '+fmt(h)+' วินาที');
      } else {
        text('kind','ความชันเส้นสัมผัสที่ A');
        text('slope','−2 ม./วินาที');
        text('note','เมื่อ B เข้าใกล้ A ความชันเข้าใกล้ −2 จึงอ่านความเร็วที่ A ได้โดยไม่ต้องหารด้วยศูนย์');
      }
      set('position',{'aria-label':get('kind').textContent+' '+get('slope').textContent});
    }
    function mode(guess){
      const open=guess!==null;
      get('quiz').hidden=open;
      get('answer').hidden=!open;
      input.value=open?'450':'400';
      axes(open);
      draw();
      if(open){
        text('reply',(guess==='−'?'ถูกครับ! ':guess==='+'?'ลองดูอีกที ':'')+'รถถอยกลับ ความชันที่ A เป็นลบ');
        get('reply').focus({preventScroll:true});
      } else set('position',{'aria-label':'กราฟตำแหน่งกับเวลา จุด A อยู่ที่ 5 เมตร เมื่อเวลา 4 วินาที'});
    }
    root.querySelectorAll('[data-sign]').forEach(b=>b.addEventListener('click',()=>mode(b.dataset.sign)));
    get('show').addEventListener('click',()=>mode(''));
    input.addEventListener('input',draw);
    root.querySelectorAll('[data-to]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.to;draw();}));
    get('reset').addEventListener('click',()=>{mode(null);get('show').focus({preventScroll:true});});
    mode(null);
    root.dataset.ready='true';
  }
  if(typeof document$!=='undefined') document$.subscribe(setup);
  else if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
