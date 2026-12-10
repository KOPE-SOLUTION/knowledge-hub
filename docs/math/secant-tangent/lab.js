(() => {
  const slider = document.getElementById("ep10-time");
  if (!slider || slider.dataset.ready) return;
  slider.dataset.ready = "1";
  const el = suffix => document.getElementById("ep10-" + suffix);
  const dot = el("b");
  const deepSlider = el("deep-time");
  const fmt = (value, digits) => String(Number(value.toFixed(digits)));

  function draw() {
    const n = Math.round(Number(slider.value) * 100);
    const t = n / 100;
    const x = n * n / 10000;
    const slope = (n + 100) / 100;
    const seconds = fmt(t, 2), metres = fmt(x, 4);
    const coincident = n === 100;
    deepSlider.value = slider.value;
    dot.setAttribute("transform", `translate(${40 + 128*t} ${210 - 40*x})`);
    const line = el("line");
    line.setAttribute("d", `M104 ${170 + 20*slope} L328 ${170 - 50*slope}`);
    line.style.visibility = coincident ? "hidden" : "visible";
    el("coords").textContent = `${seconds} วินาที · ${metres} เมตร`;
    el("read").textContent = coincident ? "B ซ้อนกับ A · ความเร็วที่ A เท่ากับ 2 เมตร/วินาที" :
      `ความเร็วเฉลี่ย ${fmt(slope,2)} เมตร/วินาที`;
    el("how").textContent = coincident ? "เมื่อ B ซ้อนกับ A จะหาความเร็วอย่างไร?" : `เลข ${fmt(slope,2)} มาจากไหน?`;
    el("work").hidden = coincident;
    el("limit").hidden = !coincident;
    if (!coincident) {
      el("rise").textContent = `(${metres} − 1) เมตร`;
      el("run").textContent = `(${seconds} − 1) วินาที`;
      el("result").textContent = `= ${fmt(slope,2)} เมตร/วินาที`;
      el("step").textContent = `จาก A ถึง B รถขยับไป ${fmt((n*n-10000)/10000,4)} เมตร ในเวลา ${fmt((n-100)/100,2)} วินาที`;
    }
    const pixelT = 30 + 70*t;
    const pixelX = 125 - 24*x;
    el("area-v").setAttribute("d", `M30 125 H${pixelT} V${125 - 48*t} Z`);
    el("height").setAttribute("d", `M${pixelT} 125 V${pixelX}`);
    el("deep-dot").setAttribute("cx", pixelT);
    el("deep-dot").setAttribute("cy", pixelX);
    el("area-result").textContent = `ที่ ${seconds} วินาที พื้นที่ = ½ × ${seconds} × ${fmt(2*t,2)} = ${metres} เมตร ตำแหน่งของ B จึงเป็น ${metres} เมตร`;
  }
  function select(value) {
    slider.value = value;
    draw();
  }
  function drag(e) {
    const svg = dot.ownerSVGElement;
    const point = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    select(Math.max(1, Math.min(2, (point.x-40)/128)).toFixed(2));
  }
  dot.addEventListener("pointerdown", e => { dot.setPointerCapture(e.pointerId); drag(e); });
  dot.addEventListener("pointermove", e => { if (dot.hasPointerCapture(e.pointerId)) drag(e); });
  slider.addEventListener("input", draw);
  deepSlider.addEventListener("input", () => select(deepSlider.value));
  el("example").addEventListener("click", () => select("1.10"));
  draw();
})();
