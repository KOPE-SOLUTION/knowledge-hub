(() => {
  const lab = document.querySelector('#trip-lab');
  if (!lab) return;
  const get = id => lab.querySelector('#trip-' + id);
  const time = get('time'), guess = get('guess'), solution = get('solution');
  const button = get('reveal'), feedback = get('feedback');

  function trip(t) {
    if (t < 2) return { speed: 2*t, metres: t*t };
    if (t < 5) return { speed: 4, metres: 4 + 4*(t-2) };
    const u = t - 5;
    return { speed: 4 - 2*u, metres: 16 + 4*u - u*u };
  }
  const x = t => 43 + 41*t;
  const y = speed => 195 - 20.5*speed;
  const format = n => String(Number(n.toFixed(2)));

  function draw() {
    const t = time.valueAsNumber;
    const { speed, metres } = trip(t);
    const phase = t === 0 ? 'จุดเริ่มต้น' : t < 2 ? 'กำลังเร่ง' : t < 5 ? 'วิ่งด้วยอัตราเร็วคงที่' : t < 7 ? 'กำลังชะลอ' : 'หยุดแล้ว';
    const points = [0, 2, 5].filter(k => k < t).concat(t)
      .map(k => x(k) + ',' + y(trip(k).speed)).join(' ');
    get('area').setAttribute('points', '43,195 ' + points + ' ' + x(t) + ',195');
    get('trace').setAttribute('points', points);
    get('guide').setAttribute('d', 'M' + x(t) + ' ' + y(speed) + 'V195');
    get('point').setAttribute('cx', x(t));
    get('point').setAttribute('cy', y(speed));
    get('car').setAttribute('transform', 'translate(' + (43 + 287*metres/20) + ' 44)');
    get('clock').textContent = t.toFixed(1) + ' / 7 วินาที';
    get('phase').textContent = phase;
    get('speed').textContent = format(speed);
    time.setAttribute('aria-valuetext', t.toFixed(1) + ' วินาที ' + phase + ' ' + format(speed) + ' เมตรต่อวินาที');
    if (!solution.hidden) get('progress').textContent = 'ระยะทางที่วิ่งมาแล้ว ' + format(metres) + ' เมตร';
  }

  function setRevealed(show) {
    solution.hidden = !show;
    guess.readOnly = show;
    get('progress').hidden = !show;
    get('area').setAttribute('visibility', show ? 'hidden' : 'visible');
    for (const id of ['colours','cuts']) get(id).setAttribute('visibility', show ? 'visible' : 'hidden');
    button.setAttribute('aria-expanded', String(show));
    button.hidden = show;
    get('reset').hidden = !show;
    time.value = show ? '7' : '0';
    draw();
  }

  time.addEventListener('input', draw);
  get('quiz').addEventListener('submit', event => {
    event.preventDefault();
    if (!solution.hidden) return;
    const n = guess.valueAsNumber;
    if (!guess.reportValidity()) return;
    feedback.textContent = guess.value === '' ? 'เปิดพื้นที่ทั้งสามช่วงแล้ว รถวิ่งได้รวม 20 เมตร' :
      n === 20 ? 'ทายถูกครับ! ทั้งสามช่วงรวมกันได้ 20 เมตร' :
      'คุณทาย ' + guess.value + ' เมตร ลองเทียบกับพื้นที่ทั้งสามช่วงด้านล่างครับ';
    setRevealed(true);
    get('reset').focus({preventScroll:true});
  });
  get('reset').addEventListener('click', () => {
    guess.value = '';
    feedback.textContent = '';
    setRevealed(false);
    time.focus();
  });
  draw();
})();
