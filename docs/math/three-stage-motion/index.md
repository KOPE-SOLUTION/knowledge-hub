---
title: รถเร่ง วิ่งคงที่ แล้วชะลอจนหยุด ใน 7 วินาทีไปได้กี่เมตร?
description: เลื่อนเวลาตามรถใน KOPE Formula EP08 ทายระยะทางรวม แล้วเปิดดูว่าพื้นที่สามช่วงใต้กราฟอัตราเร็ว–เวลารวมกันอย่างไร
social_image: math/three-stage-motion/preview.png
social_image_alt: รถสีส้มกับกราฟอัตราเร็ว–เวลาที่ไต่ขึ้น ราบ แล้วลาดลงจนถึงศูนย์ที่ 7 วินาที
hide:
  - toc
---

# รถเร่ง วิ่งคงที่ แล้วชะลอจนหยุด ใน 7 วินาทีไปได้กี่เมตร?

รถเริ่มจากหยุดนิ่ง เร่งสม่ำเสมอจนถึง **4 เมตรต่อวินาทีใน 2 วินาที** วิ่งคงที่อีก **3 วินาที** แล้วชะลอสม่ำเสมอจนหยุดใน **2 วินาทีสุดท้าย** ลองเลื่อนเวลาแล้วทายว่ารถวิ่งได้ทั้งหมดกี่เมตรครับ

<div id="trip-lab">
  <link rel="stylesheet" href="lab.css">
  <div class="trip-panel">
    <div class="trip-readings"><strong id="trip-phase">จุดเริ่มต้น</strong><span>อัตราเร็ว <b id="trip-speed">0</b> ม./วินาที</span></div>
    <svg id="trip-plot" viewBox="0 0 370 244" role="img" aria-labelledby="trip-title trip-description">
      <title id="trip-title">รถบนถนนและกราฟอัตราเร็วตามเวลา</title>
      <desc id="trip-description">รถเริ่มจากหยุดนิ่ง เส้นประแสดงการเดินทางทั้งเจ็ดวินาที จุดบนกราฟบอกอัตราเร็ว ณ เวลาที่เลือก</desc>
      <path d="M18 44H352" stroke="#667a72" stroke-width="2"/>
      <g id="trip-car" transform="translate(43 44)">
        <path d="M-20 -6L-16 -11L-11 -18H1L9 -11L17 -9Q21 -8 20 -3H-20Z" fill="#ecab6a" stroke="#5e4233" stroke-width="1.6"/>
        <path d="M-12 -12L-9 -16H-5V-12ZM-3 -16H0L6 -12H-3Z" fill="#365a60"/>
        <g fill="#2c4243"><circle cx="-12" cy="-3" r="4"/><circle cx="12" cy="-3" r="4"/></g>
      </g>
      <g class="road-ticks"><text x="17" y="64">จุดเริ่ม</text><text x="353" y="64" text-anchor="end">จุดหยุด</text></g>
      <text x="14" y="96" class="axis-name">อัตราเร็ว (ม./วินาที)</text>
      <path d="M43 113H330 M43 154H330 M125 113V195 M248 113V195" class="grid"/>
      <g id="trip-colours" visibility="hidden">
        <path d="M43 195L125 113V195Z" fill="#8bc8ac"/>
        <path d="M125 195V113H248V195Z" fill="#ecc18b"/>
        <path d="M248 195V113L330 195Z" fill="#c5b2d4"/>
      </g>
      <polygon id="trip-area" points="43,195 43,195 43,195" fill="#a4d6bd"/>
      <path d="M43 195L125 113H248L330 195" class="outline"/>
      <polyline id="trip-trace" points="43,195" class="trace"/>
      <path d="M43 105V195H342" class="axis"/>
      <g id="trip-cuts" visibility="hidden"><path d="M125 113V195 M248 113V195" class="cuts"/></g>
      <g class="ticks" text-anchor="end"><text x="34" y="199">0</text><text x="34" y="158">2</text><text x="34" y="117">4</text></g>
      <g class="ticks" text-anchor="middle"><text x="43" y="216">0</text><text x="125" y="216">2</text><text x="248" y="216">5</text><text x="330" y="216">7</text></g>
      <text x="347" y="237" text-anchor="end" class="axis-name">เวลา (วินาที)</text>
      <path id="trip-guide" d="M43 195V195" class="guide"/><circle id="trip-point" cx="43" cy="195" r="4.6" fill="#fffaf0" stroke="#12685a" stroke-width="2.6"/>
    </svg>
    <div class="trip-control"><label for="trip-time">เลื่อนเวลาตามรถ</label><output for="trip-time" id="trip-clock" aria-live="off">0.0 / 7 วินาที</output></div>
    <input id="trip-time" type="range" min="0" max="7" step="0.1" value="0" aria-valuetext="0 วินาที">
    <p class="trip-progress" id="trip-progress" hidden></p>
  </div>
  <form id="trip-quiz">
    <label for="trip-guess">ครบ 7 วินาที รถวิ่งได้กี่เมตร?</label>
    <div class="trip-actions"><input id="trip-guess" type="number" min="0" step="any" inputmode="decimal" placeholder="ทายในใจหรือใส่ตัวเลข"><span>เมตร</span><button id="trip-reveal" type="submit" aria-controls="trip-solution" aria-expanded="false">ดูพื้นที่ทั้งสามช่วง</button><button id="trip-reset" type="button" hidden>ลองทายอีกครั้ง</button></div>
  </form>
  <p id="trip-feedback" role="status"></p>
  <div id="trip-solution" hidden>
    <h2>พื้นที่ใต้กราฟตลอด 7 วินาที</h2>
    <ol class="trip-parts">
      <li><strong>0–2 วินาที · เร่ง</strong><span>สามเหลี่ยม · 2 × 4 ÷ 2 = <b>4 เมตร</b></span></li>
      <li><strong>2–5 วินาที · วิ่งคงที่</strong><span>สี่เหลี่ยมผืนผ้า · 3 × 4 = <b>12 เมตร</b></span></li>
      <li><strong>5–7 วินาที · ชะลอ</strong><span>สามเหลี่ยม · 2 × 4 ÷ 2 = <b>4 เมตร</b></span></li>
    </ol>
    <p class="trip-total">ระยะทางรวม <strong>4 + 12 + 4 = 20 เมตร</strong></p>
    <p>ลองเลื่อนเวลากลับไปที่วินาทีที่ 2 หรือ 5 แล้วดูว่ารถวิ่งมาแล้วกี่เมตร</p>
  </div>
  <noscript>เปิด JavaScript เพื่อเลื่อนเวลาตามรถและดูเฉลยในบททดลองนี้</noscript>
</div>
<script src="lab.js" defer></script>

[ย้อนดู EP07 · เทียบรถเร่งกับรถช้าลง แล้วพลิกกราฟซ้อนกัน](../slowing-car/index.md)

[ต่อไป EP09 · เลื่อนจุด A และ B แล้วหาความเร็วจากกราฟตำแหน่ง–เวลา](../position-slope/index.md)
