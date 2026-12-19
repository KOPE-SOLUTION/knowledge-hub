(() => {
  function setup() {
    const root = document.getElementById('force21');
    if (!root || root.dataset.ready) return;
    const el = name => root.querySelector('#' + name + '21');
    const svg = root.querySelector('svg');
    const slider = el('x');
    const fmt = n => Number(n.toFixed(3));
    function update() {
      const x = Number(slider.value);
      const force = 2 + x;
      const px = 40 + 60*x;
      const py = 242 - 24*force;
      const tip = 30 + 4*force;
      el('cart').setAttribute('transform', 'translate(' + px + ' 0)');
      el('arrow').setAttribute('d', `M18 30H${tip-8}V24L${tip} 33L${tip-8} 42V36H18Z`);
      el('base').setAttribute('width', 60*x);
      el('top').setAttribute('d', `M40 194H${px}V${py}Z`);
      el('guide').setAttribute('d', `M${px} 242V${py}`);
      el('point').setAttribute('cx', px);
      el('point').setAttribute('cy', py);
      el('distance').textContent = 'ระยะ ' + x + ' เมตร';
      el('forceValue').textContent = fmt(force) + ' N';
      el('title').textContent = `ที่ระยะ ${x} เมตร แรงดึง ${fmt(force)} นิวตัน`;
      el('calc').textContent = `ที่ระยะ ${x} เมตร\nสีเขียว ${fmt(2*x)} J + สีส้ม ${fmt(x*x/2)} J\nงานสะสม ${fmt(2*x+x*x/2)} จูล`;
    }
    function setPosition(value) {
      slider.value = value;
      update();
    }
    function drag(event) {
      const p = new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
      setPosition(Math.round((p.x-40)/6)/10);
    }
    svg.onpointerdown = event => {
      if (!event.isPrimary || event.target.closest("text")) return;
      svg.setPointerCapture(event.pointerId);
      drag(event);
    };
    svg.onpointermove = event => {
      if (svg.hasPointerCapture(event.pointerId)) drag(event);
    };
    slider.oninput = update;
    root.querySelectorAll('[data-x]').forEach(b => b.onclick = () => setPosition(b.dataset.x));
    function reveal(choice) {
      setPosition(4);
      el('quiz').hidden = true;
      el('answer').hidden = false;
      const feedback = {8:'ยังขาดสามเหลี่ยมสีส้มครับ ',16:'ถูกแล้วครับ ',24:'เราใช้แรงถึง 6 N เฉพาะตอนปลายทางครับ '};
      el('reply').textContent = (feedback[choice] || '') + 'ครบ 4 เมตรได้ 16 จูล ลองเลื่อนกลับเพื่อดูงานสะสมแต่ละตำแหน่ง';
      el('reply').focus({preventScroll:true});
    }
    root.querySelectorAll('[data-j]').forEach(b => b.onclick = () => reveal(b.dataset.j));
    el('show').onclick = () => reveal();
    el('reset').onclick = () => {
      el('answer').hidden = true;
      el('quiz').hidden = false;
      setPosition(2);
      slider.focus({preventScroll:true});
    };
    update();
    root.dataset.ready = 'true';
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
