(() => {
  function setup() {
    const select = document.querySelector('#bars13');
    if (!select || select.dataset.ready) return;
    select.dataset.ready = 'true';
    const x = t => 36 + 150*t;
    const y = v => 160 - 121*v/13;
    const speed = t => 1 + 3*t*t;
    document.querySelector('#line13').setAttribute('d',Array.from({length:81}, (_,i) => {
      const t = i/40;
      return (i ? 'L' : 'M') + x(t) + ' ' + y(speed(t));
    }).join(' '));
    function update() {
      const n = Number(select.value), dt = 2/n;
      const values = Array.from({length:n}, (_,i) => speed(i*dt));
      const rects = values.map((v,i) => {
        const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
        for (const [key,value] of Object.entries({x:x(i*dt),y:y(v),width:150*dt,height:160-y(v)})) {
          rect.setAttribute(key,value);
        }
        return rect;
      });
      document.querySelector('#rects13').replaceChildren(...rects);
      const distance = (dt*values.reduce((sum,v) => sum+v,0)).toFixed(2);
      document.querySelector('#result13').textContent = n+' แท่ง · กว้างแท่งละ '+dt+' วินาที · ประมาณ '+distance+' เมตร';
      document.querySelector('#values13').textContent = dt+' × ('+values.join(' + ')+') ≈ '+distance+' เมตร';
    }
    select.addEventListener('change',update);
    update();
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
