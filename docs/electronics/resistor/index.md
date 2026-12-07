---
title: ตัวต้านทานคุมกระแสอย่างไร?
description: ทดลองเปลี่ยนตัวต้านทานจาก 1 เป็น 2 กิโลโอห์มที่แรงดัน 5 โวลต์ แล้วอ่านค่ากระแสจากมิเตอร์และ BetterSPICE
hide:
  - toc
---

# ตัวต้านทานคุมกระแสอย่างไร?

**ห้องทดลองวงจร · EP01** ลองทายก่อนกดครับ ถ้าเพิ่มความต้านทานเป็นสองเท่าโดยคงแรงดันไว้ที่ 5 โวลต์ กระแสจะเหลือเท่าไร?

<iframe id="resistor-experiment" src="lab/simulator.html" title="ทดลองเปลี่ยนตัวต้านทานและอ่านกระแส" style="display:block;width:100%;height:850px;border:0;border-radius:16px"></iframe>
<script>
(() => {
  const frame = document.getElementById('resistor-experiment');
  let observer;
  function fit() {
    let main;
    try { main = frame.contentDocument?.querySelector('main'); } catch { return; }
    if (!main) return;
    const resize = () => { frame.style.height = Math.ceil(main.getBoundingClientRect().height + 2) + 'px'; };
    resize();
    observer?.disconnect();
    observer = new ResizeObserver(resize);
    observer.observe(main);
  }
  frame.addEventListener('load', fit);
  fit();
})();
</script>

[เปิดห้องทดลองเต็มหน้า](lab/simulator.html)

[ย้อนดู EP01.1 · เทียบท่อน้ำสองท่อเพื่อรู้จักตัวต้านทาน](../resistor-intro/index.md)

[ตอนถัดไป · EP02 หลอด LED ดวงเดิม ทำไมความสว่างถึงเปลี่ยน?](../led/index.md)

