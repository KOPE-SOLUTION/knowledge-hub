(() => {
  const lab = document.getElementById("water-lab");
  const button = document.getElementById("water-start");
  const timer = document.getElementById("water-time");
  const result = document.getElementById("water-result");
  const wide = document.getElementById("cup-wide");
  const narrow = document.getElementById("cup-narrow");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const duration = 4200;

  function fill(cup, height) {
    cup.setAttribute("y", 296 - height);
    cup.setAttribute("height", height);
  }

  function draw(fraction) {
    // Relative fill heights from the clip, collected over the same interval.
    fill(wide, 59 * fraction);
    fill(narrow, 23 * fraction);
    timer.textContent = (fraction * duration / 1000).toFixed(1);
  }

  button.addEventListener("click", () => {
    if (lab.classList.contains("is-running")) return;
    draw(0);
    lab.classList.add("is-running");
    button.setAttribute("aria-disabled", "true");
    button.textContent = "กำลังปล่อยน้ำ…";
    result.textContent = "น้ำเริ่มไหลพร้อมกันทั้งสองฝั่ง";
    const start = performance.now();

    function tick(now) {
      const fraction = reducedMotion.matches ? 1 : Math.min(1, (now - start) / duration);
      draw(fraction);
      if (fraction < 1) {
        requestAnimationFrame(tick);
        return;
      }
      lab.classList.remove("is-running");
      button.removeAttribute("aria-disabled");
      button.textContent = "ลองปล่อยน้ำอีกครั้ง";
      result.textContent = "ครบ 4.2 วินาที แก้วใต้ท่อที่มีช่วงแคบได้น้ำน้อยกว่า เพราะน้ำไหลผ่านท่อนี้ต่อวินาทีน้อยกว่า";
    }

    tick(start);
  });
})();
