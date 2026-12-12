---
title: รถเร็วขึ้นเท่าไหร่ในแต่ละวินาที?
description: เลื่อนเวลาตามรถ อ่านกราฟความเร็ว–เวลา แล้วลองทายความเร่งก่อนเปิดเฉลย
hide:
  - toc
---

# รถเร็วขึ้นเท่าไหร่ในแต่ละวินาที?

ต่อจาก [กราฟตำแหน่ง–เวลาบอกความเร็วอย่างไร?](../secant-tangent/index.md) คราวนี้ดูความเร็วที่เพิ่มขึ้นตามเวลากันครับ รถออกตัวจากหยุดนิ่งและเร่งสม่ำเสมอ เลื่อนเวลาแล้วสังเกตรถกับจุดบนกราฟ

<link rel="stylesheet" href="lab.css?v=2">
<div id="accel11">
  <svg viewBox="0 0 360 310" role="img" aria-label="รถเคลื่อนที่จากหยุดนิ่งตามกราฟความเร็ว–เวลา">
    <text x="14" y="22" class="heading">รถบนทาง · ตำแหน่ง x = t² เมตร</text>
    <path d="M35 80H325" class="road"/><g id="car11" transform="translate(35 0)"><rect x="-15" y="49" width="42" height="19" rx="6" class="car"/><circle cx="-6" cy="71" r="5" class="wheel"/><circle cx="18" cy="71" r="5" class="wheel"/></g>
    <text id="x11" x="16" y="108" class="read">ตำแหน่ง 0 เมตร</text>
    <text x="14" y="137" class="heading">ความเร็ว v (เมตร/วินาที)</text>
    <path d="M42 270V153M42 270H328" class="axis"/>
    <path d="M42 270L318 162" class="line"/>
    <path id="tri11" d="M180 216H318V162Z" class="triangle" hidden/>
    <circle id="dot11" cx="42" cy="270" r="7" class="dot"/>
    <text x="20" y="274">0</text><text x="172" y="291">1</text><text x="310" y="291">2</text>
    <text x="8" y="220">2</text><text x="8" y="166">4</text><text x="264" y="307">เวลา t (วินาที)</text>
    <text id="v11" x="54" y="167" class="read">ความเร็ว 0 เมตร/วินาที</text>
  </svg>
  <label for="time11"><strong>เวลา</strong> <output id="time-value11">0</output> วินาที</label>
  <input id="time11" type="range" min="0" max="2" step="0.01" value="0" aria-label="เลื่อนเวลา 0 ถึง 2 วินาที">
  <p>เลื่อนไปที่ 1 และ 2 วินาที แล้วอ่านความเร็วจากกราฟครับ</p>
  <p id="quiz11">จากวินาทีที่ 1 ถึงวินาทีที่ 2 รถมีความเร่งเท่าไหร่?</p>
  <button id="reveal11" type="button" aria-expanded="false" aria-controls="answer11">ลองทายแล้วกดดูเฉลย</button>
  <div id="answer11" hidden>
    <p>จากวินาทีที่ 1 ถึงวินาทีที่ 2 ความเร็วเพิ่มจาก 2 เป็น 4 เมตร/วินาที</p>
    <p>ทุกครั้งที่ผ่านไปหนึ่งวินาที ความเร็วเพิ่มขึ้นสองเมตรต่อวินาที</p>
    <p class="equation11">a = Δv/Δt = (4 − 2)/(2 − 1) = 2 เมตร/วินาที²</p>
    <p>ความเร่งคืออัตราการเปลี่ยนความเร็วต่อเวลา</p>
  </div>
  <p><a href="../secant-tangent/">ย้อนดูบท EP10 เรื่องความเร็ว ณ จุดหนึ่ง</a></p>
</div>
<script src="lab.js"></script>

ต่อไป: [EP12 ความเร่งติดลบ รถถอยหลังหรือเปล่า?](../negative-acceleration/index.md)
