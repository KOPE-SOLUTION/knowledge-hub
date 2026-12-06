---
title: รถวิ่งอยู่แล้วเร่งต่อ 4 วินาที ไปได้กี่เมตร?
description: ทดลองเลื่อนเวลา ดูรถเร่งจาก 2 เป็น 6 เมตรต่อวินาที แล้วหาระยะทางจากพื้นที่สี่เหลี่ยมคางหมูใต้กราฟอัตราเร็ว–เวลา ใน KOPE Formula EP06
social_image: math/trapezoid-motion/preview.png
social_image_alt: รถสีส้มและพื้นที่สี่เหลี่ยมคางหมูใต้กราฟอัตราเร็ว เมื่อรถวิ่งผ่านไป 2 วินาที
hide:
  - toc
---

# รถวิ่งอยู่แล้วเร่งต่อ 4 วินาที ไปได้กี่เมตร?

<div id="speed-lab" data-initial-speed="2">
  <link rel="stylesheet" href="../speed-area/lab.css">
  <p>ตอนเริ่มจับเวลา รถวิ่งอยู่ที่ <strong>2 เมตรต่อวินาที</strong> แล้วเร่งสม่ำเสมอจนถึง <strong>6 เมตรต่อวินาทีใน 4 วินาที</strong> ลองทายระยะทางก่อน แล้วเลื่อนเวลาเพื่อดูว่าหน้ารถกับพื้นที่สีเขียวขยับไปถึงไหน</p>
  <svg viewBox="0 0 600 407" role="img" aria-labelledby="speed-title speed-desc">
    <title id="speed-title">รถและกราฟอัตราเร็ว–เวลา</title>
    <desc id="speed-desc">ด้านบนเป็นรถบนถนน ด้านล่างเป็นกราฟที่เริ่มสูงจากศูนย์ 2 เมตรต่อวินาทีและเอียงขึ้นไปถึง 6 เมตรต่อวินาที เมื่อเลื่อนเวลา พื้นที่สีเขียวระหว่างด้านตั้งทั้งสองบอกระยะทางสะสมของรถ</desc>
    <rect width="600" height="407" fill="#fcfaf2"/>
    <g fill="#234449" font-size="24" font-weight="600"><text x="22" y="37">เส้นทางรถ</text><text id="speed-velocity" x="555" y="37" text-anchor="end">2 ม./วินาที</text><text x="22" y="185">อัตราเร็ว (เมตร/วินาที)</text></g>
    <g stroke="#697e71" fill="none"><path d="M22 105H572" stroke-width="3"/><path d="M114 105v7m100 -7v7m100 -7v7m100 -7v7m100 -7v7" stroke-width="2"/></g>
    <g font-size="22" text-anchor="middle" fill="#354f51"><text x="114" y="139">0 ม.</text><text x="214" y="139">4 ม.</text><text x="314" y="139">8 ม.</text><text x="414" y="139">12 ม.</text><text id="speed-goal" x="514" y="139">? ม.</text></g>
    <g id="speed-car">
      <path d="M26 91q0-8 5-13l11-15q3-5 12-5h17q6 0 12 6l14 13 10 3q7 2 7 11v3H26Z" fill="#edad71" stroke="#694331" stroke-width="2.5"/>
      <path d="M39 77l9-13h14v13zm28-13h6l14 13H67Z" fill="#365b61"/>
      <path d="M34 83h56" stroke="#f9d3a3" stroke-width="2"/>
      <g fill="#233b3e"><circle cx="44" cy="95" r="9"/><circle cx="95" cy="95" r="9"/></g>
      <g fill="#bec8bd"><circle cx="44" cy="95" r="4"/><circle cx="95" cy="95" r="4"/></g>
      <path d="M109 103h10l-5 5Z" fill="#ab5029"/>
    </g>
    <path d="M20 152H580" stroke="#ced9cc"/>
    <polygon id="speed-area" points="114,334 114,295.3333 114,295.3333 114,334" fill="#80bfa8" stroke="#256e5e" stroke-width="2"/>
    <path d="M214 211v123m100-123v123m100-123v123m100-123v123" stroke="#c9d5cb" stroke-width="1.7" fill="none"/>
    <path d="M114 204v130h418 M109 218h5 M109 257h5 M109 295h5" fill="none" stroke="#294b4d" stroke-width="2.8"/>
    <path d="m110 210 4-9 4 9m407 120 9 4-9 4" fill="none" stroke="#294b4d" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M114 295.3333 514 218" stroke="#48776c" stroke-width="2.6" stroke-dasharray="7 6"/>
    <path d="M114 334V295.3333" stroke="#97502e" stroke-width="3.5"/>
    <line id="speed-cursor" x1="114" x2="114" y1="295.3333" y2="334" stroke="#97502e" stroke-width="2.5"/>
    <circle id="speed-dot" cx="114" cy="295.3333" r="5.5" fill="#fffaf1" stroke="#1c7364" stroke-width="3"/>
    <g fill="#294b4d" font-size="23" text-anchor="end"><text x="102" y="225">6</text><text x="102" y="264">4</text><text x="102" y="302">2</text></g>
    <g fill="#294b4d" font-size="23" text-anchor="middle"><text x="114" y="363">0</text><text x="214" y="363">1</text><text x="314" y="363">2</text><text x="414" y="363">3</text><text x="514" y="363">4</text></g>
    <text x="533" y="393" font-size="23" text-anchor="end" fill="#294b4d">เวลา (วินาที)</text>
  </svg>
  <div class="speed-controls">
    <label for="speed-time">เลื่อนเวลา <output id="speed-read" aria-live="off" for="speed-time">0 วินาที</output></label>
    <input type="range" id="speed-time" min="0" max="4" step="0.1" value="0">
    <div class="speed-buttons"><button id="speed-play" type="button">ดูรถวิ่ง</button><button id="speed-reset" type="button">เริ่มที่ศูนย์</button></div>
  </div>
  <div class="speed-result"><span>ระยะทาง = อัตราเร็วเฉลี่ย × เวลา</span><strong id="speed-distance">[(2 + 2) ÷ 2] × 0 = 0 เมตร</strong></div>
  <noscript>เปิด JavaScript เพื่อเลื่อนเวลา หรืออ่านวิธีคำนวณได้ด้านล่าง</noscript>
</div>
<script src="../speed-area/lab.js" defer></script>

## ด้านคู่ขนานของสี่เหลี่ยมคางหมูอยู่ตรงไหน?

ลองหยุดที่ **2 วินาที** แล้วมองด้านตั้งทั้งสองของพื้นที่สีเขียว ด้านซ้ายสูง **2 เมตรต่อวินาที** เท่ากับอัตราเร็วตอนเริ่มจับเวลา ส่วนด้านขวาสูง **4 เมตรต่อวินาที** เท่ากับอัตราเร็วตอนนี้ ระยะห่างระหว่างสองด้านคือเวลาที่ผ่านไป **2 วินาที**

เพราะรถเร่งสม่ำเสมอ อัตราเร็วเฉลี่ยในช่วงนี้จึงเท่ากับ (2 + 4) ÷ 2 = 3 เมตรต่อวินาที คูณด้วยเวลา 2 วินาที ได้ **6 เมตร** ลองเลื่อนต่อไปอีก 2 วินาที แล้วดูว่ารถไปได้ไกลขึ้นอีกเท่าไร

<details><summary>ดูเฉลยเมื่อครบ 4 วินาที</summary>
<p>อัตราเร็วเฉลี่ยตลอดสี่วินาทีเท่ากับ (2 + 6) ÷ 2 = 4 เมตรต่อวินาที รถจึงวิ่งได้ <strong>4 × 4 = 16 เมตร</strong> ครึ่งแรกไปได้ 6 เมตร ครึ่งหลังไปได้อีก 10 เมตร รวมกันเท่ากับพื้นที่สี่เหลี่ยมคางหมูทั้งรูป</p>
</details>

[ย้อนดู EP05 · เมื่อรถเริ่มจากหยุดนิ่ง พื้นที่ใต้กราฟเป็นรูปอะไร?](../accelerating-car/index.md)

[ต่อไป EP07 · เลื่อนเวลาเทียบรถสองคัน แล้วพลิกรูปซ้อนกัน](../slowing-car/index.md)
