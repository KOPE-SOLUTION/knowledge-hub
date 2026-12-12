(() => {
  const slider = document.getElementById("time12");
  if (!slider || slider.dataset.ready) return;
  slider.dataset.ready = "1";
  const output = document.getElementById("time-value12");
  const car = document.getElementById("car12");
  const x = document.getElementById("x12");
  const dot = document.getElementById("dot12");
  const v = document.getElementById("v12");
  const triangle = document.getElementById("tri12");
  const button = document.getElementById("reveal12");
  const answer = document.getElementById("answer12");
  function draw() {
    const t = Number(slider.value);
    const velocity = 6 - 2 * t;
    output.value = t.toFixed(2).replace(/\.00$/, "");
    car.setAttribute("transform", `translate(${35 + 32.5*(6*t-t*t)} 0)`);
    x.textContent = `ตำแหน่ง ${(6*t-t*t).toFixed(2)} เมตร`;
    dot.setAttribute("cx", 42 + 138*t);
    dot.setAttribute("cy", 270 - 18*velocity);
    v.textContent = `ความเร็ว +${velocity.toFixed(2)} เมตร/วินาที`;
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
