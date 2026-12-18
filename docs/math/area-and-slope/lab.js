(() => {
  function setup() {
    const lab = document.querySelector('#motion15');
    if (!lab || lab.dataset.ready) return;
    lab.dataset.ready = 'true';
    const get = name => lab.querySelector('#' + name + '15');
    const time = get('time'), play = get('play');
    const x = t => 32 + 200*t, ys = d => 138 - 22*d, yv = v => 138 - 14*v;
    const distance = t => t + t**3, speed = t => 1 + 3*t*t;
    const fmt = n => String(Number(n.toFixed(2)));
    function svg(group, tag, attrs, label) {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [k,v] of Object.entries(attrs)) node.setAttribute(k, v);
      if (label != null) node.textContent = label;
      group.appendChild(node);
    }
    for (let i=0; i<=5; i++) {
      svg(get('marks'), 'circle', {cx:30+i*60, cy:46, r:3, fill:'#284957'});
      svg(get('marks'), 'text', {x:30+i*60, y:67, 'text-anchor':'middle'}, i+' ม.');
    }
    for (const [key,y,ticks,units] of [['S',ys,[0,1,2,3,4,5],'เมตร'],['V',yv,[0,2,4,6,8],'ม./วินาที']]) {
      const grid = get('grid'+key);
      for (const n of ticks) {
        svg(grid,'path',{d:'M32 '+y(n)+'H332',stroke:'#dbe5df'});
        svg(grid,'text',{x:24,y:y(n)+5,'text-anchor':'end'},n);
      }
      for (const n of [0,.5,1,1.5]) {
        svg(grid,'path',{d:'M'+x(n)+' 24V138',stroke:'#dbe5df'});
        svg(grid,'text',{x:x(n),y:160,'text-anchor':'middle'},n);
      }
      svg(grid,'path',{d:'M32 23V138H340',stroke:'#385563',fill:'none','stroke-width':1.4});
      svg(grid,'text',{x:10,y:15},units);
      svg(grid,'text',{x:282,y:160,'text-anchor':'middle'},'เวลา (วิ)');
    }
    const path = (id,d) => get(id).setAttribute('d',d);
    // Exact Béziers. For v, the tangent at the left endpoint is horizontal.
    const arc = t => 'M32 '+yv(1)+'Q'+x(t/2)+' '+yv(1)+' '+x(t)+' '+yv(speed(t));
    path('curveV',arc(1.5));
    path('curveS','M32 138C132 '+ys(.5)+' 232 '+ys(1)+' 332 '+ys(distance(1.5)));
    let open = false, frame = 0, verdict = '';
    function render(t = Number(time.value)) {
      const s = distance(t), v = speed(t);
      get('clock').textContent = t.toFixed(2);
      time.setAttribute('aria-valuetext',fmt(t)+' วินาที');
      get('car').setAttribute('transform','translate('+(30+60*s)+' 36)');
      path('trail','M30 46H'+(30+60*s));
      const metres = fmt(s)+' เมตร', velocity = fmt(v)+' ม./วินาที';
      get('distance').textContent = metres;
      get('road').setAttribute('aria-label','รถอยู่ห่างจากจุดเริ่ม '+metres);
      for (const [key,y] of [['S',ys(s)],['V',yv(v)]]) {
        path('guide'+key,'M32 '+y+'H'+x(t)+'V138');
        get('dot'+key).setAttribute('cx',x(t));
        get('dot'+key).setAttribute('cy',y);
      }
      get('position').setAttribute('aria-label','เวลา '+fmt(t)+' วินาที ระยะทาง '+metres);
      if (!open) return;
      const message = t===1 ? verdict : 'ลองกด “ไปที่ 1 วิ” เพื่อดูสามเหลี่ยมบนเส้นสัมผัส';
      if (get('reply').textContent!==message) get('reply').textContent=message;
      get('speed').textContent = get('rate').textContent = velocity;
      get('sum').textContent = metres;
      get('velocity').setAttribute('aria-label','ความเร็ว '+velocity+' พื้นที่สะสม '+metres);
      path('area',arc(t)+'V138H32Z');
      // Intersect the tangent s + v*(u-t) with the baseline and the right edge.
      path('tangent','M'+x(Math.max(0,t-s/v))+' 138L332 '+ys(s+v*(1.5-t)));
      get('legs').toggleAttribute('hidden',t!==1);
      path('triangle',t===1 ? 'M132 138H332V50Z' : '');
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      play.textContent = '▶ เล่น';
      play.setAttribute('aria-label','เล่นการเคลื่อนที่');
    }
    function show(guess, focus) {
      open = true;
      get('quiz').hidden = true;
      get('explore').hidden = false;
      get('slope').removeAttribute('hidden');
      const lead = guess==='4' ? 'ถูกครับ! ' : guess==='2' ? '2 ม./วินาที คือค่าเฉลี่ยครับ ' : '';
      verdict = lead+'ตอนครบ 1 วินาที รถวิ่งได้ 2 เมตร และกำลังวิ่งเร็ว 4 เมตร/วินาที';
      render();
      if (focus) get('reply').focus({preventScroll:true});
    }
    lab.querySelectorAll('[data-guess]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.guess,true)));
    get('reveal').addEventListener('click',()=>show(null,true));
    time.addEventListener('input',()=>{stop(); if (!open) show(); else render()});
    get('one').addEventListener('click',()=>{stop();time.value='1';if (!open) show(); else render()});
    get('retry').addEventListener('click',()=>{
      stop(); open=false; time.value='1';
      get('slope').setAttribute('hidden','');
      get('quiz').hidden=false;get('explore').hidden=true;
      render();lab.querySelector('[data-guess]').focus();
    });
    play.addEventListener('click',()=>{
      if (frame) {stop();render();return}
      if (!open || time.valueAsNumber===1.5) time.value='0';
      if (!open) show(); else render();
      const from=time.valueAsNumber,start=performance.now();
      play.textContent='Ⅱ หยุด';play.setAttribute('aria-label','หยุดชั่วคราว');
      function tick(now) {
        if (!lab.isConnected) {stop();return}
        const t=Math.min(1.5,from+Math.max(0,now-start)/4000);
        time.value=String(Math.round(t*20)/20);
        render(t);
        if (t<1.5) frame=requestAnimationFrame(tick); else stop();
      }
      frame=requestAnimationFrame(tick);
    });
    time.value='1';
    render();
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
