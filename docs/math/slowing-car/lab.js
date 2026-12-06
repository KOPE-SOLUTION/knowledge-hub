(() => {
  const lab = document.querySelector('#reverse-lab');
  if (!lab) return;
  const get = id => lab.querySelector('#' + id);
  const time = get('compare-time'), flip = get('compare-flip'), plot = get('compare-plot');
  const copy = get('flip-copy');
  const left = 47, right = 345, base = 212;
  const y = speed => base - 22 * speed;

  function drawCar(id, initial, speed, seconds, width) {
    const metres = Number((seconds * (initial + speed) / 2).toFixed(3));
    const points = `0,${base} 0,${y(initial)} ${width},${y(speed)} ${width},${base}`;
    get(id + '-area').setAttribute('points', points);
    const dot = get(id + '-point');
    dot.setAttribute('cx', width);
    dot.setAttribute('cy', y(speed));
    get(id + '-distance').textContent = metres + ' เมตร';
    get(id + '-speed').textContent = speed + ' ม./วินาที';
    return metres;
  }

  function draw() {
    const t = time.valueAsNumber, width = 56 * t;
    const upSpeed = Number((2 + t).toFixed(1)), downSpeed = Number((6 - t).toFixed(1));
    const up = drawCar('up', 2, upSpeed, t, width);
    const down = drawCar('down', 6, downSpeed, t, width);
    if (!t) flip.value = '0';
    flip.disabled = !t;
    const percent = flip.valueAsNumber, p = percent / 100;
    // Reflect the selected interval about its own midpoint, with the axes held fixed.
    const scale = Math.cos(Math.PI * p);
    const shift = left + (right - left) * p + width / 2 * (1 - scale);
    copy.setAttribute('points', get('up-area').getAttribute('points'));
    copy.setAttribute('transform', `matrix(${scale} 0 0 1 ${shift} 0)`);
    copy.setAttribute('visibility', p > 0 ? 'visible' : 'hidden');
    get('time-value').value = t + ' วินาที';
    get('flip-value').value = percent + '%';
    time.setAttribute('aria-valuetext', `${t} วินาที รถเร่ง ${up} เมตร รถช้าลง ${down} เมตร`);
    const lead = Number((down - up).toFixed(3));
    let status;
    if (!t) status = 'เริ่มจับเวลา ทั้งสองคันยังสะสมระยะทาง 0 เมตร ลองเลื่อนเวลาไปข้างหน้า';
    else if (t === 4) status = percent === 100
      ? 'ขอบทั้งสี่ด้านซ้อนพอดี! รถทั้งสองคันวิ่งได้ 16 เมตรเท่ากัน'
      : 'ครบ 4 วินาทีแล้ว ลองพลิกสีม่วงจนสุด แล้วดูขอบทั้งสี่ด้าน';
    else if (percent === 100) status = `ที่ ${t} วินาที รูปสีเขียวยังมีพื้นที่มากกว่า คันที่ช้าลงไปไกลกว่า ${lead} เมตร`;
    else if (t === 2) status = 'ที่ 2 วินาที รถทั้งสองมีอัตราเร็วเท่ากัน แต่รถสีเขียวไปไกลกว่า 4 เมตร';
    else status = `ที่ ${t} วินาที คันที่ช้าลงไปไกลกว่า ${lead} เมตร ลองเทียบพื้นที่สีทึบ`;
    const message = get('compare-status');
    if (message.textContent !== status) message.textContent = status;
    flip.setAttribute('aria-valuetext', percent + '%' + (percent === 100 ? ' ' + status : ''));
  }
  time.addEventListener('input', draw);
  flip.addEventListener('input', draw);

  // The range is always available to keyboard users. Vertical swipes scroll the page.
  let drag = null;
  plot.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || flip.disabled) return;
    const scale = plot.getScreenCTM()?.a;
    if (!scale) return;
    plot.setPointerCapture(event.pointerId);
    drag = {id: event.pointerId, x: event.clientX, start: flip.valueAsNumber, span: (right-left)*scale};
  });
  function move(event) {
    if (drag?.id !== event.pointerId) return;
    flip.value = String(Math.max(0, Math.min(100, Math.round(drag.start + 100*(event.clientX-drag.x)/drag.span))));
    draw();
  }
  plot.addEventListener('pointermove', move);
  plot.addEventListener('pointerup', event => { move(event); if (drag?.id === event.pointerId) drag = null; });
  for (const type of ['lostpointercapture', 'pointercancel']) {
    plot.addEventListener(type, event => { if (drag?.id === event.pointerId) drag = null; });
  }
  draw();
})();
