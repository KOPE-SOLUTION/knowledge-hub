(() => {
  const lab = document.querySelector('#speed-lab');
  if (!lab) return;
  const get = key => lab.querySelector('#speed-' + key);
  const range = get('time'), play = get('play'), reset = get('reset');
  const car = get('car'), cursor = get('cursor'), dot = get('dot');
  const read = get('read'), distance = get('distance'), goal = get('goal');
  const strips = Array.from(lab.querySelectorAll('.speed-strip'));
  const triangle = get('area'), velocity = get('velocity');
  let tenths = 0, frame = null, startTime = 0;

  function draw(value) {
    tenths = Math.max(0, Math.min(40, value));
    const seconds = tenths / 10;
    const speed = triangle ? 1.5 * tenths / 10 : 3;
    const metres = triangle ? Number((seconds * speed / 2).toFixed(4)) : 3 * tenths / 10;
    const x = 114 + 10 * tenths;
    range.value = String(seconds);
    range.setAttribute('aria-valuetext', seconds + ' วินาที อัตราเร็ว ' + speed + ' เมตรต่อวินาที ระยะทาง ' + metres + ' เมตร');
    read.value = seconds + ' วินาที';
    if (triangle) {
      const y = 334 - 116 * tenths / 40;
      triangle.setAttribute('points', `114,334 ${x},${y} ${x},334`);
      dot.setAttribute('cy', y);
      cursor.setAttribute('y1', y);
      velocity.textContent = speed + ' ม./วินาที';
      distance.textContent = seconds + ' × ' + speed + ' ÷ 2 = ' + metres + ' เมตร';
    } else {
      distance.textContent = '3 × ' + seconds + ' = ' + metres + ' เมตร';
      strips.forEach((strip, i) => strip.setAttribute('width', Math.max(0, Math.min(100, 10 * tenths - i * 100))));
    }
    const roadOffset = triangle ? metres * 400 / 12 : 10 * tenths;
    car.setAttribute('transform', 'translate(' + roadOffset + ' 0)');
    cursor.setAttribute('x1', x);
    cursor.setAttribute('x2', x);
    dot.setAttribute('cx', x);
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
