(() => {
  const slider = document.getElementById("time11");
  if (!slider || slider.dataset.ready) return;
  slider.dataset.ready = "1";
  const output = document.getElementById("time-value11");
  const car = document.getElementById("car11");
  const x = document.getElementById("x11");
  const dot = document.getElementById("dot11");
  const v = document.getElementById("v11");
  const triangle = document.getElementById("tri11");
  const button = document.getElementById("reveal11");
  const answer = document.getElementById("answer11");
  function draw() {
    const t = Number(slider.value);
    const velocity = 2 * t;
    output.value = t.toFixed(2).replace(/\.00$/, "");
    car.setAttribute("transform", `translate(${35 + 65*t*t} 0)`);
    x.textContent = `ตำแหน่ง ${(t*t).toFixed(2)} เมตร`;
    dot.setAttribute("cx", 42 + 138*t);
    dot.setAttribute("cy", 270 - 27*velocity);
    v.textContent = `ความเร็ว ${velocity.toFixed(2)} เมตร/วินาที`;
    triangle.toggleAttribute("hidden", button.getAttribute("aria-expanded") !== "true");
  }
  slider.addEventListener("input", draw);
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "ซ่อนเฉลย" : "ลองทายแล้วกดดูเฉลย";
    answer.hidden = !open;
    triangle.toggleAttribute("hidden", !open);
  });
  draw();
})();
