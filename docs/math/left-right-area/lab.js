(() => {
  function setup() {
    const lab = document.querySelector('#area14');
    if (!lab || lab.dataset.ready) return;
    lab.dataset.ready = 'true';
    const get = id => lab.querySelector('#' + id + '14');
    const buttons = lab.querySelectorAll('[data-edge]');
    const count = get('count');
    const x = t => 36 + 150*t;
    const y = v => 208 - 13*v;
    const speed = t => 1 + 3*t*t;
    const el = (tag, attrs, text) => {
      const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      if (text != null) node.textContent = text;
      return node;
    };
    const grid = get('grid');
    for (const v of [0, 2, 4, 6, 8, 10, 12, 13]) {
      grid.append(el('path', {d:'M36 '+y(v)+'H336', stroke:'#dae6e0'}),
        el('text', {x:28, y:y(v)+4, 'text-anchor':'end'}, v));
    }
    for (let t=0; t<=2; t+=0.5) {
      grid.append(el('path', {d:'M'+x(t)+' 39V208', stroke:'#dae6e0'}),
        el('text', {x:x(t), y:225, 'text-anchor':'middle'}, t));
    }
    function draw() {
      const n = Number(count.value), dt = 2/n;
      get('width').textContent = 'แท่งละ '+dt+' วินาที';
      const side = lab.dataset.side;
      if (!side) return;
      const right = side === 'right';
      const edge = right ? 'ขอบขวา' : 'ขอบซ้าย';
      const col = right ? '#a84409' : '#165898';
      const bars = [], dots = [], values = [];
      for (let i=0; i<n; i++) {
        const a = i*dt, b = (i+1)*dt, t = right ? b : a;
        const v = speed(t), top = y(v);
        values.push(v);
        // Exact quadratic Bezier on [a,b] with control point at the tangent intersection.
        const d = 'M'+x(a)+' '+top+'H'+x(b)+'V'+y(speed(b))+
          'Q'+x((a+b)/2)+' '+y(1+3*a*b)+' '+x(a)+' '+y(speed(a))+'Z';
        bars.push(el('rect', {x:x(a),y:top,width:150*dt,height:208-top,
          fill:right?'#ffcc91':'#afdafe',stroke:col,'stroke-width':1}),
          el('path', {d,fill:right?'#f58039':'#26b581'}),
          el('path', {d,fill:'url(#hatch14)'}),
          el('path', {d:'M'+x(t)+' '+top+'V208',stroke:col,'stroke-width':2}));
        dots.push(el('circle', {cx:x(t),cy:top,r:4,stroke:'white','stroke-width':1.25,fill:col}));
      }
      get('bars').replaceChildren(...bars);
      get('dots').replaceChildren(...dots);
      const sum = values.reduce((a,b)=>a+b,0)*dt;
      const gap = dt*(speed(2)-speed(0));
      const left = right ? sum-gap : sum;
      const label = edge+' · '+sum+' เมตร';
      get('result').textContent = label;
      get('hint').textContent = (right?'นับเกิน ':'นับขาด ')+Math.abs(sum-10)+
        ' เมตร · ดูลายเฉียง'+(right?'เหนือเส้นโค้ง':'ใต้เส้นโค้ง');
      get('lo').textContent = left;
      get('hi').textContent = left+gap;
      get('samples').textContent = edge+' · ใช้ความเร็ว'+(right?'ปลาย':'ต้น')+'ช่วง (เมตร/วินาที) คูณด้วยความกว้างแท่ง (วินาที)';
      get('calc').textContent = dt+' × ('+values.join(' + ')+') = '+sum+' เมตร';
      lab.querySelector('svg').setAttribute('aria-label','กราฟความเร็ว–เวลา '+n+' แท่ง '+label);
      get('compare').hidden = false;
    }
    buttons.forEach(btn => btn.addEventListener('click', () => {
      lab.dataset.side = btn.dataset.edge;
      buttons.forEach(b => b.setAttribute('aria-pressed',String(b===btn)));
      draw();
    }));
    count.addEventListener('change',draw);
    draw();
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
