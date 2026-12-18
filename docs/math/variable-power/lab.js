(() => {
  function setup() {
    const root = document.querySelector('#heater19');
    if (!root || root.dataset.ready) return;
    const get = key => root.querySelector('#' + key + '19');
    const text = (key, value) => { get(key).textContent = value; };
    const powers = [get('p1-'), get('p2-')];
    const fmt = n => String(+n.toFixed(2));
    let frame;

    // One tick represents 0.1 h. Integer Wh keeps both terms and their sum exact.
    function draw(tick) {
      const watts = powers.map(p => p.valueAsNumber);
      const wh = watts.map((w,i) => w * Math.max(0, Math.min(10, tick-10*i)) / 10);
      const total = (wh[0]+wh[1])/1000;
      const y = watts.map(w => 156 - 60*w/1000);
      const quiz = get('answer').hidden;
      text('clock', tick/10+' ชม.');
      text('energy', quiz ? '? kWh' : total.toFixed(2)+' kWh');
      text('desc', 'ชั่วโมงแรก '+watts[0]+' วัตต์ ชั่วโมงที่สอง '+watts[1]+' วัตต์'+
        (quiz ? '' : ' ผ่านไป '+tick/10+' ชั่วโมง ใช้ไฟ '+fmt(total)+' หน่วย'));
      get('calc').innerHTML = '<span>'+fmt(wh[0]/1000)+'</span> + <span>'+
        fmt(wh[1]/1000)+'</span> = '+fmt(total)+' หน่วย';
      [...get('bars').children].forEach((bar,i) => {
        bar.setAttribute('y',y[i]);
        bar.setAttribute('height',156-y[i]);
        bar.setAttribute('width',132*Math.max(0, Math.min(10,tick-10*i))/10);
        text('w'+(i+1),watts[i].toLocaleString('en-US')+' วัตต์');
        powers[i].setAttribute('aria-valuetext',watts[i]+' วัตต์');
      });
      get('first').setAttribute('d','M40 '+y[0]+'H172');
      get('second').setAttribute('d','M172 '+y[1]+'H304');
      get('step').setAttribute('d','M172 '+y[0]+'V'+y[1]);
      get('dot').setAttribute('cx',40+132*tick/10);
      get('dot').setAttribute('cy',y[tick<10?0:1]);
      get('bars').setAttribute('visibility',quiz?'hidden':'visible');
      get('dot').setAttribute('visibility',quiz?'hidden':'visible');
    }
    function update() {
      cancelAnimationFrame(frame);
      text('reply','');
      draw(20);
    }
    function mode(guess) {
      const quiz = guess === null;
      get('quiz').hidden = !quiz;
      get('answer').hidden = quiz;
      powers[0].value = 1000;
      powers[1].value = 500;
      update();
      if (!quiz) {
        text('reply',(guess==='1.5'?'ถูกครับ! ':guess?'เฉลยคือ 1.5 หน่วยครับ ':'')+
          'ชั่วโมงแรกใช้ 1 หน่วย ชั่วโมงที่สองใช้อีกครึ่งหน่วย');
        get('reply').focus({preventScroll:true});
      }
    }
    powers.forEach(p => p.addEventListener('input', update));
    get('swap').onclick = () => {
      [powers[0].value,powers[1].value] = [powers[1].value,powers[0].value];
      update();
    };
    get('play').onclick = () => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      let last = -1;
      function tick(now) {
        if (!root.isConnected) return;
        const n = Math.min(20,Math.max(0,Math.floor((now-start)/200)));
        if (last!==n) draw(n);
        last=n;
        if (n<20) frame=requestAnimationFrame(tick);
      }
      tick(start);
    };
    get('reset').onclick = () => { mode(null); get('show').focus({preventScroll:true}); };
    get('show').onclick = () => mode('');
    root.querySelectorAll('[data-answer]').forEach(b => {
      b.onclick = () => mode(b.dataset.answer);
    });
    mode(null);
    root.dataset.ready='true';
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
