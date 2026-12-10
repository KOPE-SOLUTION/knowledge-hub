---
title: หลอดเดิม ทำไมความสว่างถึงเปลี่ยน?
description: สลับตัวต้านทานอนุกรมกับ LED สีแดงที่แรงดัน 5 โวลต์ แล้วเทียบแสงจำลองและกระแสจาก BetterSPICE
hide:
  - toc
---

# หลอดเดิม ทำไมความสว่างถึงเปลี่ยน?

**ห้องทดลองวงจร · EP02** ลองทายก่อนกดครับ ถ้าเปลี่ยนจาก 330 Ω เป็น 1 kΩ โดยยังใช้แหล่งจ่าย 5 โวลต์ หลอดสีแดงจะสว่างขึ้นหรือหรี่ลง?

<iframe id="led-experiment" src="lab/simulator.html" title="เปลี่ยนตัวต้านทานเพื่อเทียบแสงของ LED และกระแสในวงจร" style="display:block;width:100%;height:850px;border:0;border-radius:16px"></iframe>
<script>
(() => {
  const frame = document.getElementById('led-experiment');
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

[ย้อนดู EP01 · ตัวต้านทานคุมกระแสอย่างไร?](../resistor/index.md)

[ทดลองต่อใน EP03 · แรงดันตกคร่อม LED และตัวต้านทาน](../voltage-drop/index.md)
