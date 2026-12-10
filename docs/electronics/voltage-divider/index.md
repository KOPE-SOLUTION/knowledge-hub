---
title: วงจรแบ่งแรงดัน
hide:
  - toc
---

# วงจรแบ่งแรงดัน

**ห้องทดลองวงจร · EP04** ถ้าแหล่งจ่ายยังเป็น 5 โวลต์ แล้วเปลี่ยนตัวต้านทานตัวล่างจาก 1 kΩ เป็น 3 kΩ แรงดันที่จุดกลางจะขึ้นหรือลงครับ? ลองเลือกค่าแล้วดูมิเตอร์ได้เลย

<iframe id="divider-experiment" src="lab/simulator.html" title="เปลี่ยนตัวต้านทานเพื่อวัดแรงดันที่จุดกลาง" style="display:block;width:100%;height:850px;border:0;border-radius:16px"></iframe>
<script>
(() => {
  const frame = document.getElementById('divider-experiment');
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

[กลับไปทดลอง EP03 · แรงดันตกคร่อม](../voltage-drop/index.md)
