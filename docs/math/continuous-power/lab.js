(() => {
  function setup() {
    const root = document.getElementById('heater20');
    if (!root || root.dataset.ready) return;
    const get = id => root.querySelector('#' + id + '20');
    const slider = get('n');
    const presets = root.querySelectorAll('[data-n]');
    function draw(group, type, attrs) {
      const node = document.createElementNS('http://www.w3.org/2000/svg', type);
      for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
      get(group).append(node);
    }
    function update() {
      const n = Number(slider.value);
      get('bars').replaceChildren();
      get('dots').replaceChildren();
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const t = 2*i/n, p = 0.5 + 0.375*t*t;
        sum += p*2/n;
        const x = 40 + 132*t, y = 156 - 60*p;
        draw('bars','rect',{x,y,width:264/n,height:60*p,stroke:'#137565','stroke-width':n>32?0.5:1});
        draw('dots','circle',{cx:x,cy:y,r:Math.min(3,90/n)});
      }
      get('energy').textContent = sum.toFixed(3) + ' kWh';
      get('count').textContent = n + ' แท่ง';
      get('step').textContent = 'แต่ละแท่งกว้าง ≈ ' + Number((120/n).toFixed(3)) + ' นาที';
      get('desc').textContent = 'กำลังไฟเพิ่มจาก 0.5 เป็น 2 kW ใน 2 ชั่วโมง ใช้ขอบซ้าย ' + n + ' แท่ง ได้ประมาณ ' + sum.toFixed(3) + ' หน่วย';
      get('calc').textContent = 'ยังขาด ≈ ' + (2-sum).toFixed(3) + ' หน่วย';
      presets.forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.n) === n));
    }
    slider.oninput = update;
    presets.forEach(b => b.onclick = () => { slider.value = b.dataset.n; update(); });
    function reveal(choice) {
      get('quiz').hidden = true;
      get('answer').hidden = false;
      get('reply').textContent = (choice === '2' ? 'ถูกแล้วครับ ' : choice === '1.5' ? 'น้อยไปครับ ลองเพิ่มเป็น 4 แท่งก็เกิน 1.5 หน่วยแล้ว ' : choice ? 'มากไปครับ ลองดูผลรวมเมื่อแบ่งเป็น 64 แท่ง ' : '') +
        'พื้นที่ใต้เส้นโค้งทั้งหมดเท่ากับ 2 kWh หรือ 2 หน่วย ลองเพิ่มจำนวนแท่งแล้วดูว่าค่าประมาณเข้าใกล้ 2 แค่ไหน';
      get('reply').focus({preventScroll:true});
    }
    root.querySelectorAll('[data-answer]').forEach(b => b.onclick = () => reveal(b.dataset.answer));
    get('show').onclick = () => reveal();
    get('reset').onclick = () => {
      get('answer').hidden = true;
      get('quiz').hidden = false;
      root.querySelector('[data-answer]').focus({preventScroll:true});
    };
    update();
    root.dataset.ready = 'true';
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
