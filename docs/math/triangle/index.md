---
title: ทำไมพื้นที่สามเหลี่ยมต้องหาร 2?
description: ลากยอดสามเหลี่ยมไปเลยปลายฐาน แล้วลองหมุนอีกชิ้นมาประกบเพื่อดูว่าพื้นที่เท่าเดิมได้อย่างไร พร้อมเสียงอธิบายภาษาไทยจาก KOPE SOLUTION
social_image: math/triangle/preview.png
social_image_alt: สามเหลี่ยมฐาน 6 หน่วย สูง 4 หน่วย และสูตรพื้นที่หนึ่งส่วนสองคูณฐานคูณความสูง
hide:
  - toc
---

# ทำไมพื้นที่สามเหลี่ยมต้องหาร 2?

<div class="triangle-lab" id="triangle-lab">
  <link rel="stylesheet" href="lab.css">
  <div class="lab-workspace">
    <div class="lab-board">
      <div class="lab-drawing"><canvas id="plot" width="1080" height="675" aria-label="สามเหลี่ยมฐาน 6 หน่วย สูง 4 หน่วย ใช้แถบเลื่อนใต้ภาพเพื่อขยับยอดได้">ฐานยาว 6 หน่วย สูง 4 หน่วย พื้นที่ 12 ตารางหน่วย</canvas><span id="apex-grip" aria-hidden="true"></span></div>
      <p id="board-note">ลองลากจุดที่ยอดสามเหลี่ยมไปทางขวา หรือใช้แถบเลื่อนใต้ภาพ</p>
    </div>
    <label for="apex">ตำแหน่งยอดตามแนวฐาน <output id="pos" for="apex"> · 2 หน่วยจากปลายซ้าย</output></label>
    <input id="apex" type="range" min="0" max="7" step="0.1" value="2">
    <div class="lab-actions"><button type="button" id="join">ประกบอีกชิ้น</button><button type="button" id="reset">เริ่มใหม่</button></div>
    <div class="lab-player"><label for="lesson-audio">ฟังคำอธิบายพร้อมภาพ</label>
      <audio controls preload="metadata" id="lesson-audio" aria-label="ฟังคำอธิบายสูตรพื้นที่สามเหลี่ยม" src="lesson-r7.mp3"></audio>
      <audio id="paper-sound" preload="none" src="paper-r7.mp3"></audio>
    </div>
  </div>
  <aside class="lab-formula">
    <h2 id="state">สามเหลี่ยมหนึ่งชิ้น</h2>
    <div id="formula">
      <math xmlns="http://www.w3.org/1998/Math/MathML" displaystyle="true" aria-label="เอ เท่ากับ หนึ่งส่วนสอง คูณ บี คูณ เอช"><mrow><mi>A</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>×</mo><mi>b</mi><mo>×</mo><mi>h</mi></mrow></math>
      <span id="worked" hidden>A = 24 ÷ 2 = 12</span>
    </div>
    <p id="detail" aria-live="polite">ถ้ามีสามเหลี่ยมแบบนี้อีกหนึ่งชิ้น จะประกอบเป็นรูปอะไรได้บ้าง? กด “ประกบอีกชิ้น” เพื่อดู</p>
    <dl><dt>b</dt><dd>ความยาวฐาน 6 หน่วย</dd><dt>h</dt><dd>ความสูงตั้งฉาก 4 หน่วย</dd><dt>A</dt><dd>พื้นที่สามเหลี่ยม หน่วยเป็นตารางหน่วย</dd></dl>
  </aside>
</div>
<script src="lab.js" defer></script>

**บทถัดไป** · [ลองเลื่อนชิ้นสีส้มเพื่อหาพื้นที่สี่เหลี่ยมด้านขนาน](../parallelogram/index.md)
