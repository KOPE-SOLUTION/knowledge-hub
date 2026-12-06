---
title: รถวิ่ง 4 วินาที พื้นที่ใต้กราฟบอกระยะทางได้อย่างไร?
description: เลื่อนเวลาแล้วดูรถที่วิ่งวินาทีละ 3 เมตรไปพร้อมกับการระบายสีใต้กราฟอัตราเร็ว–เวลา ใน KOPE Formula EP04
social_image: math/speed-area/preview.png
social_image_alt: รถสีส้มกับพื้นที่ใต้กราฟอัตราเร็วคงที่ เมื่อผ่านไปสองวินาทีครึ่งรถวิ่งได้ 7.5 เมตร
hide:
  - toc
---

# รถวิ่ง 4 วินาที พื้นที่ใต้กราฟบอกระยะทางได้อย่างไร?

<div id="speed-lab">
  <link rel="stylesheet" href="lab.css">
  <p>รถคันนี้วิ่งวินาทีละ <strong>3 เมตร</strong> ลองเลื่อนเวลา แล้วดูว่าหน้ารถอยู่ตรงไหนตอนที่สีใต้กราฟเต็มช่องแรก</p>
  <svg viewBox="0 0 600 407" role="img" aria-labelledby="speed-title speed-desc">
    <title id="speed-title">รถและกราฟอัตราเร็ว–เวลา</title>
    <desc id="speed-desc">ด้านบนเป็นถนน ด้านล่างเป็นกราฟเส้นแนวนอนที่ 3 เมตรต่อวินาที แต่ละช่องกว้างหนึ่งวินาที หน้ารถและขอบสีใต้กราฟขยับพร้อมกัน</desc>
    <rect width="600" height="407" fill="#fcfaf2"/>
    <g fill="#234449" font-size="24" font-weight="600"><text x="22" y="37">เส้นทางรถ</text><text x="22" y="185">อัตราเร็ว (เมตร/วินาที)</text></g>
    <g stroke="#697e71" fill="none"><path d="M22 105H572" stroke-width="3"/><path d="M114 105v7m100 -7v7m100 -7v7m100 -7v7m100 -7v7" stroke-width="2"/></g>
    <g font-size="22" text-anchor="middle" fill="#354f51"><text x="114" y="139">0 ม.</text><text x="214" y="139">3 ม.</text><text x="314" y="139">6 ม.</text><text x="414" y="139">9 ม.</text><text id="speed-goal" x="514" y="139">? ม.</text></g>
    <g id="speed-car">
      <path d="M26 91q0-8 5-13l11-15q3-5 12-5h17q6 0 12 6l14 13 10 3q7 2 7 11v3H26Z" fill="#edad71" stroke="#694331" stroke-width="2.5"/>
      <path d="M39 77l9-13h14v13zm28-13h6l14 13H67Z" fill="#365b61"/>
      <path d="M34 83h56" stroke="#f9d3a3" stroke-width="2"/>
      <g fill="#233b3e"><circle cx="44" cy="95" r="9"/><circle cx="95" cy="95" r="9"/></g>
      <g fill="#bec8bd"><circle cx="44" cy="95" r="4"/><circle cx="95" cy="95" r="4"/></g>
      <path d="M109 103h10l-5 5Z" fill="#ab5029"/>
    </g>
    <path d="M20 152H580" stroke="#ced9cc"/>
    <g><rect class="speed-strip" x="114" y="218" width="0" height="116" fill="#a4d6bd"/><rect class="speed-strip" x="214" y="218" width="0" height="116" fill="#80bfa8"/><rect class="speed-strip" x="314" y="218" width="0" height="116" fill="#a4d6bd"/><rect class="speed-strip" x="414" y="218" width="0" height="116" fill="#80bfa8"/></g>
    <path d="M214 211v123m100-123v123m100-123v123m100-123v123" stroke="#c9d5cb" stroke-width="1.7" fill="none"/>
    <path d="M114 204v130h418 M109 218h5 M109 257h5 M109 295h5" fill="none" stroke="#294b4d" stroke-width="2.8"/>
    <path d="m110 210 4-9 4 9m407 120 9 4-9 4" fill="none" stroke="#294b4d" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M114 218h400" stroke="#1c7364" stroke-width="4.8"/>
    <line id="speed-cursor" x1="114" x2="114" y1="219" y2="333" stroke="#97502e" stroke-width="2.5"/>
    <circle id="speed-dot" cx="114" cy="218" r="5.5" fill="#fffaf1" stroke="#1c7364" stroke-width="3"/>
    <g fill="#294b4d" font-size="23" text-anchor="end"><text x="102" y="225">3</text><text x="102" y="264">2</text><text x="102" y="302">1</text></g>
    <g fill="#294b4d" font-size="23" text-anchor="middle"><text x="114" y="363">0</text><text x="214" y="363">1</text><text x="314" y="363">2</text><text x="414" y="363">3</text><text x="514" y="363">4</text></g>
    <text x="533" y="393" font-size="23" text-anchor="end" fill="#294b4d">เวลา (วินาที)</text>
  </svg>
  <div class="speed-controls">
    <label for="speed-time">เลื่อนเวลา <output id="speed-read" aria-live="off" for="speed-time">0 วินาที</output></label>
    <input type="range" id="speed-time" min="0" max="4" step="0.1" value="0">
    <div class="speed-buttons"><button id="speed-play" type="button">ดูรถวิ่ง</button><button id="speed-reset" type="button">เริ่มที่ศูนย์</button></div>
  </div>
  <div class="speed-result"><span>ระยะทาง = อัตราเร็ว × เวลา</span><strong id="speed-distance">3 × 0 = 0 เมตร</strong></div>
  <noscript>เปิด JavaScript เพื่อเลื่อนเวลา หรืออ่านวิธีคำนวณได้ด้านล่าง</noscript>
</div>
<script src="lab.js" defer></script>

## ทำไมพื้นที่ถึงมีหน่วยเป็นเมตร?

หนึ่งช่องกว้าง **1 วินาที** และสูง **3 เมตรต่อวินาที** เมื่อคูณกัน หน่วยวินาทีตัดกัน เหลือระยะทาง **3 เมตร** ลองเลื่อนไปที่ 2.5 วินาที จะเห็นสีเต็มสองช่องกับอีกครึ่งช่อง รถจึงวิ่งได้ 3 + 3 + 1.5 = **7.5 เมตร**

พอครบ 4 วินาที พื้นที่เต็มทั้งสี่ช่อง ระยะทางจึงเท่ากับ **3 × 4 = 12 เมตร**

[ย้อนดู EP03 · หมุนสี่เหลี่ยมคางหมูมาประกบกัน](../trapezoid/index.md)

[ต่อไป EP05 · รถเริ่มจากหยุดนิ่ง ลองเลื่อนเวลาดูระยะทาง](../accelerating-car/index.md)
