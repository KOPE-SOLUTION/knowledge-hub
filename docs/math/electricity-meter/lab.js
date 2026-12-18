(() => {
  function setup() {
    const root = document.querySelector('#heater18');
    if (!root || root.dataset.ready) return;
    const get = key => root.querySelector('#' + key + '18');
    const text = (key,val) => { get(key).textContent = val; };
    const power = get('power'), duration = get('duration');
    const fmt = n => String(+n.toFixed(2));
    let frame;
    function draw(t) {
      const w = power.valueAsNumber, kw = w / 1000;
      const max = kw <= 1 ? 1 : 2;
      const h = 120 * kw / max;
      const x = 39 + 66*t, y = 152-h;
      text('top',max);
      text('mid',max/2);
      text('watts', w+' วัตต์');
      text('hours', duration.value+' ชั่วโมง');
      text('energy',fmt(kw*t)+' kWh');
      text('calc',fmt(kw)+' kW × '+fmt(t)+' h = '+fmt(kw*t)+' หน่วย');
      text('desc','กำลังไฟ '+w+' วัตต์ ผ่านไป '+fmt(t)+' ชั่วโมง');
      [...get('bars').children].forEach((bar,i) => {
        bar.setAttribute('y',y);
        bar.setAttribute('height',h);
        bar.setAttribute('width',66*Math.min(1,Math.max(0,t-i)));
      });
      get('line').setAttribute('d','M39 '+y+'H'+x);
      get('dot').setAttribute('cx',x);
      get('dot').setAttribute('cy',y);
    }
    function update() {
      cancelAnimationFrame(frame);
      draw(duration.valueAsNumber);
      get('play').disabled = !duration.valueAsNumber;
    }
    function mode(guess) {
      cancelAnimationFrame(frame);
      const quiz = guess === null;
      get('quiz').hidden = !quiz;
      get('answer').hidden = quiz;
      power.value = 500;
      duration.value = 2;
      update();
      get('bars').style.visibility = quiz ? 'hidden' : 'visible';
      if (quiz) text('energy','? kWh');
      else {
        text('reply',(guess==='1'?'ถูกครับ! ':guess?'ลองดูพื้นที่ครับ ':'')+'ที่ 500 วัตต์ แต่ละชั่วโมงใช้ไฟครึ่งหน่วย สองชั่วโมงจึงรวมเป็น 1 หน่วย');
        get('reply').focus({preventScroll:true});
      }
    }
    [power,duration].forEach(input=>input.addEventListener('input',update));
    root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>mode(b.dataset.answer));
    get('show').onclick=()=>mode('');
    get('reset').onclick=()=>{mode(null); get('show').focus({preventScroll:true});};
    get('play').onclick=()=>{
      cancelAnimationFrame(frame);
      const end=duration.valueAsNumber, start=performance.now();
      function tick(now) {
        if (!root.isConnected) return;
        const t=Math.min(end,Math.max(0,Math.floor((now-start)/120)/10));
        draw(t);
        if(t<end) frame=requestAnimationFrame(tick);
      }
      tick(start);
    };
    mode(null);
    root.dataset.ready='true';
  }
  if(typeof document$!=='undefined') document$.subscribe(setup);
  else if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
