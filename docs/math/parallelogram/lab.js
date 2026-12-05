(() => {
  const root = document.querySelector('#parallelogram-lab');
  if (!root) return;
  const element = name => root.querySelector('#pg-' + name);
  const unit = 50;
  const { A, B, C, D, F, G, motion } = parallelogramGeometry(unit, 72, 258);
  const points = vertices => vertices.map(point => point.join(',')).join(' ');
  element('body').setAttribute('points', points([F, B, C, D]));
  element('piece').setAttribute('points', points([A, F, D]));
  element('target').setAttribute('points', points([B, G, C]));
  const grid = [];
  for (let col = 1; col < 6; col++) grid.push('M' + (F[0] + unit * col) + ' ' + D[1] + 'V' + F[1]);
  for (let row = 1; row < 4; row++) grid.push('M' + D[0] + ' ' + (D[1] + unit * row) + 'H' + C[0]);
  element('cells').setAttribute('d', grid.join(' '));

  function draw(p) {
    const { dx, dy } = motion(p);
    const end = p === 1;
    const start = p === 0;
    element('piece').setAttribute('transform', 'translate(' + dx + ' ' + dy + ')');
    element('cells').setAttribute('visibility', end ? 'visible' : 'hidden');
    element('target').setAttribute('visibility', end ? 'hidden' : 'visible');
    element('measures').setAttribute('visibility', start || end ? 'visible' : 'hidden');
    const baseLeft = end ? F[0] : A[0];
    const baseRight = end ? G[0] : B[0];
    element('base').setAttribute('d', 'M'+baseLeft+' 271v12m0 -6H'+baseRight+'m0 -6v12');
    element('base-label').setAttribute('x', (baseLeft + baseRight) / 2);
    const hx = D[0];
    element('height').setAttribute('d', 'M'+hx+' '+D[1]+'V'+F[1]);
    element('height-label').setAttribute('x', end ? hx - 60 : hx + 14);
    element('right-angle').setAttribute('d', 'M'+hx+' '+(F[1]-13)+'h13v13');
    element('percent').textContent = Math.round(p * 100) + '%';
    const status = start ? 'ชิ้นสีส้มอยู่ทางซ้ายของเส้นตัดตั้งฉาก'
      : end ? 'ได้สี่เหลี่ยมผืนผ้า กว้าง 6 ช่อง สูง 4 แถว'
      : 'กำลังย้ายชิ้นเดิม พื้นที่ของสองชิ้นรวมกันยังเท่าเดิม';
    if (element('status').textContent !== status) element('status').textContent = status;
  }

  function initPieceControls(range, button, render) {
    let progress = Number(range.value);
    let target = progress === 100 ? 100 : 0;
    let frame = null;
    let startTime, startProgress;

    function update(value) {
      progress = Math.max(0, Math.min(100, Math.round(value)));
      range.value = String(progress);
      render(progress / 100);
      button.textContent = target === 100 ? 'กลับไปรูปเดิม' : 'ประกบเป็นสี่เหลี่ยมผืนผ้า';
    }
    function cancelAnimation() {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    }
    function animate(time) {
      const amount = Math.max(0, Math.min(1, (time - startTime) / 750));
      const smooth = amount * amount * (3 - 2 * amount);
      update(startProgress + (target - startProgress) * smooth);
      frame = amount < 1 ? requestAnimationFrame(animate) : null;
    }
    range.addEventListener('input', () => {
      cancelAnimation();
      target = Number(range.value) === 100 ? 100 : 0;
      update(Number(range.value));
    });
    button.addEventListener('click', () => {
      cancelAnimation();
      target = target === 100 ? 0 : 100;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        update(target);
        return;
      }
      startTime = performance.now();
      startProgress = progress;
      update(progress);
      frame = requestAnimationFrame(animate);
    });
    update(progress);
  }
  const range = element('position');
  initPieceControls(range, element('toggle'), draw);

  const piece = element('piece');
  const svg = piece.ownerSVGElement;
  let drag = null;

  function pointerX(event) {
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse()).x;
  }
  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    drag = null;
    if (piece.hasPointerCapture(event.pointerId)) piece.releasePointerCapture(event.pointerId);
  }
  piece.addEventListener('pointerdown', event => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    range.dispatchEvent(new Event('input'));
    drag = {id: event.pointerId, x: pointerX(event), progress: Number(range.value)};
    piece.setPointerCapture(event.pointerId);
  });
  piece.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    range.value = String(Math.round(drag.progress + 100 * (pointerX(event) - drag.x) / (B[0] - A[0])));
    range.dispatchEvent(new Event('input'));
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) piece.addEventListener(type, endDrag);
})();
