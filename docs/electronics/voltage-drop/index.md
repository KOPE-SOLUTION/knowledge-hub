---
title: แรงดันตกคร่อม LED และตัวต้านทาน
hide:
  - toc
---

# แรงดันตกคร่อม LED และตัวต้านทาน

**ห้องทดลองวงจร · EP03** เลือกวัดคร่อม LED และตัวต้านทานทีละตัว แล้วกดรวมแรงดันเพื่อเทียบกับแหล่งจ่าย 5 โวลต์ครับ

<iframe id="voltage-experiment" src="lab/simulator.html" title="ย้ายโพรบเพื่อวัดแรงดันตกคร่อม" style="display:block;width:100%;height:850px;border:0;border-radius:16px"></iframe>
<script>
(() => {
  const frame = document.getElementById('voltage-experiment');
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

[กลับไปทดลอง EP02](../led/index.md)

[ทดลองต่อใน EP04 · วงจรแบ่งแรงดัน](../voltage-divider/index.md)
