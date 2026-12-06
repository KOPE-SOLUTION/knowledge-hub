(() => {
  const lab = document.querySelector('#slope-lab');
  if (!lab) return;
  const el = name => lab.querySelector('#sl-' + name);
  const plot = el('plot'), solution = el('solution'), feedback = el('feedback');
  const guess = el('guess'), reveal = el('reveal'), triangle = el('triangle'), chord = el('chord');
  const times = {a: 2, b: 5};
  const handles = Object.fromEntries([...plot.querySelectorAll('[data-point]')].map(g => [g.dataset.point,g]));
  const px = t => 38 + 45*t;
  const py = metres => 207 - 7.7*metres;
  const format = n => String(Number(n.toFixed(2)));

  function position(t) {
    if (t <= 2) return t*t;
    if (t <= 5) return 4 + 4*(t-2);
    const u = t-5;
    return 16 + 4*u - u*u;
  }
  function draw() {
    for (const key of ['a','b']) {
      const t = times[key], metres = position(t);
      const reading = format(t)+' วินาที · '+format(metres)+' เมตร';
      el(key).value = t;
      el(key).setAttribute('aria-valuetext', reading);
      el('read-'+key).textContent = reading;
      handles[key].setAttribute('transform','translate('+px(t)+' '+py(metres)+')');
    }
    el('a').setAttribute('aria-valuemax',times.b-.5);
    el('b').setAttribute('aria-valuemin',times.a+.5);
    const ax=px(times.a), ay=py(position(times.a)), bx=px(times.b), by=py(position(times.b));
    // Eight steps per second includes the 2 s and 5 s joins exactly.
    const path=[];
    for(let tick=times.a*8; tick<=times.b*8; tick++) {
      const t=tick/8;
      path.push((path.length?'L':'M')+px(t)+' '+py(position(t)));
    }
    el('interval').setAttribute('d',path.join(' '));
    triangle.setAttribute('d','M'+ax+' '+ay+'H'+bx+'V'+by+'Z');
    chord.setAttribute('d','M'+ax+' '+ay+'L'+bx+' '+by);
  }
  function conceal() {
    solution.hidden=true;
    for(const shape of [triangle,chord]) shape.setAttribute('hidden','');
    reveal.setAttribute('aria-expanded','false');
    feedback.textContent='';
    guess.removeAttribute('aria-invalid');
  }
  function move(key, proposed) {
    const min=key==='a'?0:times.a+.5, max=key==='a'?times.b-.5:7;
    const next=Math.max(min,Math.min(max,Math.round(proposed*2)/2));
    el(key).value=next;
    if(times[key]===next) return;
    times[key]=next;
    guess.value=''; conceal(); draw();
  }
  for(const key of ['a','b']) el(key).addEventListener('input',()=>move(key,el(key).valueAsNumber));

  function svgPoint(event) {
    return new DOMPoint(event.clientX,event.clientY).matrixTransform(plot.getScreenCTM().inverse());
  }
  let drag=null;
  plot.addEventListener('pointerdown',event=>{
    const handle=event.target.closest('[data-point]');
    if(!handle || drag || event.button!==0) return;
    const p=svgPoint(event);
    let key=handle.dataset.point;
    // Transparent touch targets may overlap. A visible letter always selects
    // its own point; between two dots choose the closest in SVG coordinates.
    if(event.target.classList.contains('sl-hit')){
      const dist=k=>Math.hypot(px(times[k])-p.x,py(position(times[k]))-p.y);
      key=dist('a')<=dist('b')?'a':'b';
    }
    drag={id:event.pointerId,key,offset:p.x-px(times[key])};
    plot.setPointerCapture(event.pointerId); event.preventDefault();
  });
  plot.addEventListener('pointermove',event=>{
    if(drag && event.pointerId===drag.id) move(drag.key,(svgPoint(event).x-drag.offset-38)/45);
  });
  const finish=event=>{if(drag && event.pointerId===drag.id) drag=null;};
  for(const name of ['pointerup','pointercancel','lostpointercapture']) plot.addEventListener(name,finish);

  el('form').addEventListener('submit',event=>{
    event.preventDefault();
    const raw=guess.value.trim().replace(/[๐-๙]/g,c=>String(c.charCodeAt(0)-0x0e50)).replace(',','.');
    if(raw && (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) || !Number.isFinite(Number(raw)))) {
      conceal(); guess.setAttribute('aria-invalid','true');
      feedback.textContent='ใส่ตัวเลขตั้งแต่ศูนย์ขึ้นไป หรือเว้นว่างหากทายในใจครับ'; guess.focus(); return;
    }
    const start=position(times.a), end=position(times.b);
    const dx=end-start, dt=times.b-times.a, speed=dx/dt;
    const rounded=Math.round(speed*100)/100;
    const equal=Math.abs(speed-rounded)<1e-9?' = ':' ≈ ';
    el('distance').textContent='ตำแหน่งเปลี่ยนไป '+format(end)+' − '+format(start)+' = '+format(dx)+' เมตร';
    el('time').textContent='เวลาผ่านไป '+format(times.b)+' − '+format(times.a)+' = '+format(dt)+' วินาที';
    el('result').textContent='ความเร็วเฉลี่ย = '+format(dx)+' ÷ '+format(dt)+equal+format(rounded)+' เมตร/วินาที';
    el('explain').textContent=times.a>=2 && times.b<=5
      ?'ช่วงที่เลือกเป็นเส้นตรง ความชันจึงเท่ากันตลอดช่วง รถวิ่งด้วยความเร็วคงที่ครับ'
      :'เส้นประที่เชื่อม A กับ B บอกความเร็วเฉลี่ยระหว่างสองเวลา ช่วงที่กราฟโค้ง ความเร็วของรถเปลี่ยนไปครับ';
    feedback.textContent=!raw?'ดูวิธีคิดของช่วงที่เลือกด้านล่างครับ':
      Math.round(Number(raw)*100)===Math.round(speed*100)?'ถูกต้องครับ ลองขยับจุดดูอีกช่วงได้เลย':
      'ลองเทียบคำตอบกับผลต่างของตำแหน่งและเวลาด้านล่างครับ';
    guess.removeAttribute('aria-invalid');
    solution.hidden=false;
    for(const shape of [triangle,chord]) shape.removeAttribute('hidden');
    reveal.setAttribute('aria-expanded','true');
  });
  guess.addEventListener('input',conceal);
  el('reset').addEventListener('click',()=>{
    times.a=2; times.b=5; guess.value=''; conceal(); draw();
    feedback.textContent='กลับไปที่ A เวลา 2 วินาที และ B เวลา 5 วินาทีแล้วครับ';
  });
  draw();
})();