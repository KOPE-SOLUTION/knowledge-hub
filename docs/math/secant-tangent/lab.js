(() => {
  const slider = document.querySelector("#ep10-time");
  if (!slider || slider.dataset.ready) return;
  slider.dataset.ready = "1";
  const dot = document.querySelector("#ep10-b");
  const line = document.querySelector("#ep10-line");
  const output = document.querySelector("#ep10-read");
  function draw() {
    const t = Number(slider.value);
    const slope = 1 + t;
    dot.setAttribute("transform", `translate(${40+128*t} ${210-40*t*t})`);
    line.setAttribute("d", `M104 ${170+20*slope} L328 ${170-50*slope}`);
    line.style.visibility = t === 1 ? "hidden" : "visible";
    output.textContent = t === 1 ? "B ซ้อนกับ A · ความชันเส้นสัมผัส 2 เมตร/วินาที" :
      `B = ${t.toFixed(2)} วินาที · ความเร็วเฉลี่ย ${slope.toFixed(2)} เมตร/วินาที`;
  }
  function drag(e) {
    const svg = dot.ownerSVGElement;
    const point = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    slider.value = Math.max(1, Math.min(2,(point.x-40)/128)).toFixed(2);
    draw();
  }
  dot.addEventListener("pointerdown", e => { dot.setPointerCapture(e.pointerId); drag(e); });
  dot.addEventListener("pointermove", e => { if (dot.hasPointerCapture(e.pointerId)) drag(e); });
  slider.addEventListener("input", draw);
  draw();
})();

