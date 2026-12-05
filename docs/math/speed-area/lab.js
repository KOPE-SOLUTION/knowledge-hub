(() => {
  const lab = document.querySelector('#speed-lab');
  if (!lab) return;
  const get = key => lab.querySelector('#speed-' + key);
  const range = get('time'), play = get('play'), reset = get('reset');
  const car = get('car'), cursor = get('cursor'), dot = get('dot');
  const read = get('read'), distance = get('distance'), goal = get('goal');
  const strips = Array.from(lab.querySelectorAll('.speed-strip'));
  let tenths = 0, frame = null, startTime = 0;

  function draw(value) {
    tenths = Math.max(0, Math.min(40, value));
    const seconds = tenths / 10, metres = 3 * tenths / 10;
    const offset = 10 * tenths, x = 114 + offset;
    range.value = String(seconds);
    range.setAttribute('aria-valuetext', seconds + ' วินาที ระยะทาง ' + metres + ' เมตร');
    read.value = seconds + ' วินาที';
    distance.textContent = '3 × ' + seconds + ' = ' + metres + ' เมตร';
    car.setAttribute('transform', 'translate(' + offset + ' 0)');
    cursor.setAttribute('x1', x);
    cursor.setAttribute('x2', x);
    dot.setAttribute('cx', x);
    strips.forEach((strip, i) => strip.setAttribute('width', Math.max(0, Math.min(100, offset - i * 100))));
    goal.textContent = tenths === 40 ? '12 ม.' : '? ม.';
  }
  function buttonLabel() {
    play.textContent = frame !== null ? 'หยุดชั่วคราว' : tenths === 40 ? 'ดูอีกครั้ง' : tenths ? 'เล่นต่อ' : 'ดูรถวิ่ง';
  }
  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    buttonLabel();
  }
  function tick(now) {
    const next = Math.min(40, Math.floor((now - startTime) / 100));
    if (next !== tenths) draw(next);
    if (tenths === 40) stop();
    else frame = requestAnimationFrame(tick);
  }
  range.addEventListener('input', () => {
    const next = Math.round(range.valueAsNumber * 10);
    stop();
    draw(next);
    buttonLabel();
  });
  play.addEventListener('click', () => {
    if (frame !== null) return stop();
    if (tenths === 40) draw(0);
    startTime = performance.now() - tenths * 100;
    frame = requestAnimationFrame(tick);
    buttonLabel();
  });
  reset.addEventListener('click', () => { stop(); draw(0); buttonLabel(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  draw(Math.round(range.valueAsNumber * 10));
  buttonLabel();
})();
