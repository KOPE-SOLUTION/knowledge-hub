---
title: ความเร่งติดลบ รถกำลังถอยหลังหรือเปล่า?
description: เลื่อนเวลาตามรถ อ่านกราฟความเร็ว–เวลา แล้วลองทายความเร่งก่อนเปิดเฉลย
hide:
  - toc
---

# ความเร่งติดลบ รถกำลังถอยหลังหรือเปล่า?

ต่อจาก [EP11 ความเร่ง](../acceleration/index.md) คราวนี้ดูความเร็วที่ลดลงตามเวลากัน กำหนดให้ทางขวาเป็นทิศบวก รถชะลอจาก +6 เหลือ +2 เมตร/วินาทีใน 2 วินาที เลื่อนเวลาแล้วสังเกตรถกับจุดบนกราฟ

<link rel="stylesheet" href="lab.css?v=2">
<div id="accel12">
  <svg viewBox="0 0 360 310" role="img" aria-label="รถเคลื่อนไปทางขวาและชะลอลงตามกราฟความเร็ว–เวลา">
    <text x="14" y="22" class="heading">ทิศบวก → · ตำแหน่ง x = 6t − t² เมตร</text>
    <path d="M35 80H325" class="road"/><g id="car12" transform="translate(35 0)"><rect x="-15" y="49" width="42" height="19" rx="6" class="car"/><circle cx="-6" cy="71" r="5" class="wheel"/><circle cx="18" cy="71" r="5" class="wheel"/></g>
    <text id="x12" x="16" y="108" class="read">ตำแหน่ง 0 เมตร</text>
    <text x="14" y="137" class="heading">ความเร็ว v (เมตร/วินาที)</text>
    <path d="M42 270V153M42 270H328" class="axis"/>
    <path d="M42 162L318 234" class="line"/>
    <path id="tri12" d="M42 162H318V234Z" class="triangle" hidden/>
    <circle id="dot12" cx="42" cy="162" r="7" class="dot"/>
    <text x="20" y="274">0</text><text x="172" y="291">1</text><text x="310" y="291">2</text>
    <text x="8" y="238">2</text><text x="8" y="166">6</text><text x="264" y="307">เวลา t (วินาที)</text>
    <text id="v12" x="54" y="150" class="read">ความเร็ว +6 เมตร/วินาที</text>
  </svg>
  <label for="time12"><strong>เวลา</strong> <output id="time-value12">0</output> วินาที</label>
  <input id="time12" type="range" min="0" max="2" step="0.01" value="0" aria-label="เลื่อนเวลา 0 ถึง 2 วินาที">
  <p>เลื่อนไปที่ 1 และ 2 วินาที แล้วอ่านความเร็วจากกราฟครับ</p>
  <p id="quiz12">ความเร่งติดลบแบบนี้ รถกำลังถอยหลังหรือเปล่า?</p>
  <button id="reveal12" type="button" aria-expanded="false" aria-controls="answer12">ลองทายแล้วกดดูเฉลย</button>
  <div id="answer12" hidden>
    <p>รถยังวิ่งไปทางขวา เพราะความเร็วยังเป็นบวก จาก +6 เหลือ +2 เมตร/วินาที</p>
    <p>ทุกครั้งที่ผ่านไปหนึ่งวินาที ความเร็วลดลงสองเมตรต่อวินาที</p>
    <p class="equation12">a = <span class="fraction"><span>2 − 6</span><span>2 − 0</span></span> = −2 เมตร/วินาที²</p>
    <p>ความเร่งคืออัตราการเปลี่ยนความเร็วต่อเวลา</p>
  </div>
  <p><a href="../acceleration/">ย้อนดู EP11 ความเร่ง</a></p>
</div>
<script src="lab.js"></script>

ต่อไป [EP13 ทดลองประมาณพื้นที่ใต้กราฟโค้ง](../curved-velocity-area/index.md)
