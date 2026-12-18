(() => {
  function setup() {
    const lab = document.querySelector('#motion16');
    if (!lab || lab.dataset.ready) return;
    lab.dataset.ready = 'true';
    const get = name => lab.querySelector('#'+name+'16');
    const time = get('time'), play = get('play');
    const knots = [[0,0],[1.5,4],[3,0],[4,-2],[5,0]];
    const X = t => 36+60*t, Y = v => 126-23*v, road = x => 33+49*x;
    const path = (id,d) => get(id).setAttribute('d',d);
    const fmt = n => String(Number(n.toFixed(2))).replace('-', '−');
    const signed = n => (n > 0 ? '+' : '')+fmt(n);
    function svg(id,tag,attrs,label) {
      const node = document.createElementNS('http://www.w3.org/2000/svg',tag);
      for (const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
      if (label != null) node.textContent = label;
      get(id).appendChild(node);
    }
    for (let i=0;i<=6;i++) {
      svg('marks','circle',{cx:road(i),cy:44,r:i%2?2:3});
      if (!(i%2)) svg('marks','text',{x:road(i),y:68,'text-anchor':'middle'},i+' ม.');
    }
    for (let i=0;i<=5;i++) {
      svg('grid','path',{d:'M'+X(i)+' 20V176',stroke:'#dae3df'});
      svg('grid','text',{x:X(i),y:191,'text-anchor':'middle'},i);
    }
    for (const v of [-2,0,2,4]) {
      svg('grid','path',{d:'M36 '+Y(v)+'H336',stroke:'#dae3df'});
      svg('grid','text',{x:28,y:Y(v)+5,'text-anchor':'end'},signed(v));
    }
    // Every change of sign is a knot. Integrate only the visible part of each segment.
    function state(t) {
      let forward=0, back=0, v=0, go='M36 126', reverse='';
      for (let i=1;i<knots.length;i++) {
        const [a,u]=knots[i-1], [b,w]=knots[i], end=Math.min(t,b);
        if (end<=a) break;
        v=u+(w-u)*(end-a)/(b-a);
        const area=(u+v)*(end-a)/2;
        const line='L'+X(end)+' '+Y(v);
        if (area<0) {
          back-=area;
          reverse=(reverse || 'M216 126')+line;
        } else {
          forward+=area;
          go+=line;
        }
      }
      return {forward,back,v,go,reverse};
    }
    let frame=0, first=true, verdict='';
    function render() {
      const t=time.valueAsNumber;
      const {forward,back,v,go,reverse}=state(t);
      const x=forward-back, speed=signed(v)+' ม./วินาที';
      get('clock').textContent=t.toFixed(2);
      time.setAttribute('aria-valuetext',fmt(t)+' วินาที');
      get('status').textContent=t===0?'จุดเริ่มต้น':t===3?'จุดกลับทิศ':t===5?'รถหยุดแล้ว':v>0?'วิ่งไปทางขวา →':'← ถอยกลับ';
      lab.dataset.direction=v<0?'back':'go';
      get('car').setAttribute('transform','translate('+road(x)+' 36)');
      path('out','M33 44H'+road(forward));
      path('back','M'+road(forward)+' 44H'+road(x));
      get('road').setAttribute('aria-label','ตำแหน่งรถ '+fmt(x)+' เมตรจากจุดเริ่ม '+get('status').textContent);
      get('v').textContent=speed;
      get('graph').setAttribute('aria-label','เวลา '+fmt(t)+' วินาที ความเร็ว '+speed);
      path('green',go+'V126Z');
      path('orange',reverse?reverse+'V126Z':'');
      path('go',go); path('reverse',reverse);
      path('guide','M'+X(t)+' '+Y(v)+'V126');
      get('dot').setAttribute('cx',X(t));
      get('dot').setAttribute('cy',Y(v));
      if (get('answer').hidden) return;
      get('distance').textContent=fmt(forward+back)+' ม.';
      get('delta').textContent=signed(x)+' ม.';
      get('plus').textContent=fmt(forward)+' + '+fmt(back);
      get('minus').textContent=fmt(forward)+' − '+fmt(back);
      get('reply').textContent=t===5?verdict+'การกระจัดเป็นบวกเพราะรถจบทางขวาของจุดเริ่ม':
        t===3?'รถหยุดชั่วขณะ ลองเลื่อนต่ออีกนิดครับ':
        t>3?'รถถอยกลับ ระยะทางเพิ่ม แต่การกระจัดลดลง':
        'ขาไปรถวิ่งทิศเดียว ระยะทางจึงเท่ากับขนาดการกระจัด';
    }
    function stop() {
      cancelAnimationFrame(frame); frame=0;
      play.textContent=time.valueAsNumber===5?'▶ เล่นซ้ำ':'▶ เล่น';
    }
    function seek(t) {
      first=false;
      time.value=String(t); stop(); render();
    }
    play.addEventListener('click',()=>{
      if (frame) { stop();return; }
      if (first || time.valueAsNumber===5) time.value='0';
      first=false;
      const start=performance.now(), from=time.valueAsNumber;
      play.textContent='Ⅱ พัก';
      function tick(now) {
        if (!lab.isConnected) {stop();return;}
        const t=Math.min(5,from+Math.max(0,now-start)/1500);
        time.value=String(Math.floor(t*20)/20);
        render();
        if (t<5) frame=requestAnimationFrame(tick); else stop();
      }
      frame=requestAnimationFrame(tick);
    });
    time.addEventListener('input',()=>seek(time.valueAsNumber));
    lab.querySelectorAll('[data-to]').forEach(b=>b.addEventListener('click',()=>seek(b.dataset.to)));
    function reveal(guess) {
      verdict=guess==='8'?'ถูกครับ! ':guess==='4'?'4 เมตรคือระยะห่างครับ รถวิ่งรวม 8 เมตร ':'';
      get('answer').hidden=false; get('quiz').hidden=true;
      seek(5);
      get('reply').focus({preventScroll:true});
    }
    lab.querySelectorAll('[data-guess]').forEach(b=>b.addEventListener('click',()=>reveal(b.dataset.guess)));
    get('show').addEventListener('click',()=>reveal());
    function reset() {
      get('answer').hidden=true; get('quiz').hidden=false;
      seek(0);
    }
    get('reset').addEventListener('click',reset);
    get('hide').addEventListener('click',()=>{reset();play.focus({preventScroll:true})});
    time.value='4';render();
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
