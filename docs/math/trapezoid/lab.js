(() => {
  const lab = document.querySelector('#trapezoid-lab');
  if (!lab) return;
  const find = id => lab.querySelector('#tz-' + id);
  const piece = find('piece'), range = find('angle'), toggle = find('toggle');
  const svg = piece.ownerSVGElement;
  const pivot = { x: 300, y: 240 };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const messages = {
    start: 'สองชิ้นซ้อนกันอยู่ ลองหมุนชิ้นสีส้มครึ่งรอบ',
    moving: 'ตามขอบเอียงไปจนชิ้นสีส้มเข้าพอดีกับเส้นประ',
    joined: 'ประกบพอดี! ได้สี่เหลี่ยมด้านขนาน ฐาน 12 สูง 3 สองชิ้นรวม 36 ตารางหน่วย'
  };
  let angle = 0, phase;
  let frame = 0, destination = null;
  let pointerId = null, lastPointerAngle = null;

  function draw(value) {
    angle = Math.max(0, Math.min(180, value));
    const next = angle === 0 ? 'start' : angle === 180 ? 'joined' : 'moving';
    const displayAngle = next === 'moving' ? Math.max(1, Math.min(179, Math.round(angle))) : angle;
    piece.setAttribute('transform', 'rotate(' + angle + ' ' + pivot.x + ' ' + pivot.y + ')');
    range.value = displayAngle;
    range.setAttribute('aria-valuetext', displayAngle + ' องศา');
    find('read').value = displayAngle + '°';
    toggle.textContent = destination === 180 || (destination === null && next === 'joined') ? 'หมุนกลับ' : 'หมุนให้ดู';
    if (next === phase) return;
    phase = next;
    find('initial').setAttribute('visibility', phase === 'start' ? 'visible' : 'hidden');
    find('joined').setAttribute('visibility', phase === 'joined' ? 'visible' : 'hidden');
    find('target').setAttribute('visibility', phase === 'joined' ? 'hidden' : 'visible');
    find('status').textContent = messages[phase];
  }
  function stopAnimation() {
    cancelAnimationFrame(frame);
    frame = 0;
    destination = null;
  }
  function releaseDrag() {
    const id = pointerId;
    pointerId = lastPointerAngle = null;
    if (id !== null && piece.hasPointerCapture(id)) piece.releasePointerCapture(id);
  }
  range.addEventListener('input', () => {
    releaseDrag();
    stopAnimation();
    draw(Number(range.value));
  });
  toggle.addEventListener('click', () => {
    const end = destination === 180 || (destination === null && angle === 180) ? 0 : 180;
    releaseDrag();
    stopAnimation();
    if (reducedMotion.matches) return draw(end);
    destination = end;
    const from = angle, start = performance.now();
    const duration = Math.max(160, Math.abs(end - from) * 5);
    function animate(now) {
      const p = Math.min(1, (now - start) / duration);
      if (p >= 1) {
        stopAnimation();
        draw(end);
        return;
      }
      draw(from + (end - from) * p * p * (3 - 2 * p));
      frame = requestAnimationFrame(animate);
    }
    draw(from);
    frame = requestAnimationFrame(animate);
  });

  function pointerAngle(event) {
    const matrix = svg.getScreenCTM();
    if (!matrix) return null;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const dx = point.x - pivot.x, dy = point.y - pivot.y;
    return Math.hypot(dx, dy) < 10 ? null : Math.atan2(dy, dx) * 180 / Math.PI;
  }
  // Some mobile engines use the outer SVG's pan behaviour for nested shapes.
  // Keep a one-finger turn on the piece while leaving the rest of the page scrollable.
  piece.addEventListener('touchstart', event => {
    if (event.touches.length === 1 && event.cancelable) event.preventDefault();
  }, { passive: false });
  piece.addEventListener('pointerdown', event => {
    if (pointerId !== null || !event.isPrimary || event.button !== 0) return;
    const next = pointerAngle(event);
    if (next === null) return;
    event.preventDefault();
    stopAnimation();
    draw(angle);
    pointerId = event.pointerId;
    lastPointerAngle = next;
    piece.setPointerCapture(event.pointerId);
  });
  function movePiece(event) {
    if (event.pointerId !== pointerId) return;
    const next = pointerAngle(event);
    if (next !== null && lastPointerAngle !== null) {
      const delta = ((next - lastPointerAngle + 540) % 360) - 180;
      draw(angle + delta);
    }
    lastPointerAngle = next;
  }
  piece.addEventListener('pointermove', movePiece);
  piece.addEventListener('pointerup', event => {
    if (event.pointerId !== pointerId) return;
    movePiece(event);
    if (angle <= 5) draw(0);
    if (angle >= 175) draw(180);
    releaseDrag();
  });
  for (const type of ['pointercancel', 'lostpointercapture']) {
    piece.addEventListener(type, event => {
      if (pointerId === event.pointerId) releaseDrag();
    });
  }
  draw(Number(range.value));
})();
