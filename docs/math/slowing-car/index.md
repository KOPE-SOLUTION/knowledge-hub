---
title: รถเร่งกับรถช้าลง ใน 4 วินาทีจะไปได้ไกลเท่ากันไหม?
description: เลื่อนเวลาเทียบรถเร่งจาก 2 เป็น 6 กับรถช้าลงจาก 6 เหลือ 2 เมตรต่อวินาที แล้วพลิกพื้นที่ใต้กราฟไปซ้อนกันด้วยตัวเองใน KOPE Formula EP07
social_image: math/slowing-car/preview.png
social_image_alt: กราฟอัตราเร็ว–เวลาสองรูปบนสเกลเดียวกัน กราฟรถเร่งสีม่วงเอียงขึ้น กราฟรถช้าลงสีเขียวเอียงลง
hide:
  - toc
---

# รถเร่งกับรถช้าลง ใน 4 วินาทีจะไปได้ไกลเท่ากันไหม?

รถสีม่วงจาก EP06 เร่งจาก **2 เป็น 6 เมตรต่อวินาที** ส่วนรถสีเขียวใน EP07 ช้าลงจาก **6 เหลือ 2 เมตรต่อวินาที** ทั้งคู่เปลี่ยนอัตราเร็วสม่ำเสมอ ลองทายก่อนว่าพอครบ 4 วินาที คันไหนจะไปได้ไกลกว่า

<div id="reverse-lab">
  <link rel="stylesheet" href="lab.css">
  <div class="lab-control">
    <label for="compare-time">เลื่อนเวลา <output id="time-value" for="compare-time" aria-live="off">2 วินาที</output></label>
    <input id="compare-time" type="range" min="0" max="4" step="0.1" value="2">
  </div>
  <div class="readings">
    <div class="up"><span>EP06 · รถเร่ง</span><strong id="up-distance">6 เมตร</strong><span id="up-speed">4 ม./วินาที</span></div>
    <div class="down"><span>EP07 · รถช้าลง</span><strong id="down-distance">10 เมตร</strong><span id="down-speed">4 ม./วินาที</span></div>
  </div>
  <svg id="compare-plot" viewBox="0 0 600 274" role="img" aria-labelledby="compare-title compare-desc">
    <title id="compare-title">พื้นที่ใต้กราฟอัตราเร็ว–เวลาของรถสองคัน</title>
    <desc id="compare-desc">กราฟสีม่วงเอียงขึ้นทางซ้าย กราฟสีเขียวเอียงลงทางขวา ทั้งสองกราฟใช้สเกลเดียวกัน สีทึบแสดงพื้นที่จนถึงเวลาที่เลือก ใช้แถบเลื่อนด้านล่างเพื่อพลิกพื้นที่จากซ้ายไปซ้อนด้านขวา</desc>
    <rect width="600" height="274" rx="12" fill="#fffdf6"/>
    <g transform="translate(47 0)">
      <text class="plot-name" x="112" y="40" text-anchor="middle" fill="#75508c">รถเร่ง</text>
      <path class="grid" d="M0 80H224 M0 124H224 M0 168H224 M112 80V212 M224 80V212"/>
      <path d="M0 168 224 80" stroke="#75508c" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>
      <polygon id="up-area" fill="#d8c6e3" stroke="#75508c" stroke-width="3" points="0,212 0,168 112,124 112,212"/>
      <path class="axis" d="M0 69V212H232"/>
      <g class="ticks" text-anchor="end"><text x="-8" y="87">6</text><text x="-8" y="131">4</text><text x="-8" y="175">2</text></g>
      <g class="ticks" text-anchor="middle"><text x="0" y="238">0</text><text x="112" y="238">2</text><text x="224" y="238">4</text></g>
      <circle id="up-point" cx="112" cy="124" r="5" fill="white" stroke="#75508c" stroke-width="3"/>
    </g>
    <g transform="translate(345 0)">
      <text class="plot-name" x="112" y="40" text-anchor="middle" fill="#17695d">รถช้าลง</text>
      <path class="grid" d="M0 80H224 M0 124H224 M0 168H224 M112 80V212 M224 80V212"/>
      <path d="M0 80 224 168" stroke="#17695d" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>
      <polygon id="down-area" fill="#a4d6bd" stroke="#17695d" stroke-width="3" points="0,212 0,80 112,124 112,212"/>
      <path class="axis" d="M0 69V212H232"/>
      <g class="ticks" text-anchor="end"><text x="-8" y="87">6</text><text x="-8" y="131">4</text><text x="-8" y="175">2</text></g>
      <g class="ticks" text-anchor="middle"><text x="0" y="238">0</text><text x="112" y="238">2</text><text x="224" y="238">4</text></g>
      <circle id="down-point" cx="112" cy="124" r="5" fill="white" stroke="#17695d" stroke-width="3"/>
    </g>
    <text class="unit" x="47" y="64">ม./วินาที</text><text class="unit" x="345" y="64">ม./วินาที</text>
    <text class="unit" x="271" y="264" text-anchor="end">เวลา (วินาที)</text><text class="unit" x="569" y="264" text-anchor="end">เวลา (วินาที)</text>
    <polygon id="flip-copy" visibility="hidden" fill="#795494" fill-opacity=".22" stroke="#654079" stroke-width="3.5" stroke-dasharray="7 3" vector-effect="non-scaling-stroke" pointer-events="none"/>
  </svg>
  <div class="lab-control flip-control">
    <label for="compare-flip">พลิกสีม่วงไปซ้อนสีเขียว <output id="flip-value" for="compare-flip" aria-live="off">0%</output></label>
    <input id="compare-flip" type="range" min="0" max="100" step="1" value="0" aria-describedby="flip-help">
    <small id="flip-help">ลากแถบพลิก หรือปัดบนกราฟไปทางขวา เลื่อนกลับเพื่อแยกรูป</small>
  </div>
  <p id="compare-status" role="status" aria-atomic="true">ที่ 2 วินาที รถทั้งสองมีอัตราเร็วเท่ากัน แต่รถสีเขียวไปไกลกว่า 4 เมตร</p>
  <noscript>เปิด JavaScript เพื่อเลื่อนเวลาและพลิกรูป หรืออ่านวิธีเทียบพื้นที่ด้านล่าง</noscript>
</div>
<script src="lab.js" defer></script>

## ลองหยุดที่ 2 วินาที แล้วค่อยเลื่อนไปที่ 4

ตอนวินาทีที่ 2 ทั้งสองคันวิ่งด้วยอัตราเร็ว **4 เมตรต่อวินาที** เท่ากัน ลองมองพื้นที่ที่สะสมมาตั้งแต่เริ่มจับเวลา รถที่เริ่มเร็วไปได้ **10 เมตร** ส่วนรถที่เริ่มช้าไปได้ **6 เมตร** จากนั้นเลื่อนเวลาให้ครบ 4 วินาที แล้วพลิกรูปสีม่วงให้สุด ดูว่าขอบเอียงของสองรูปอยู่ตรงไหน

<details><summary>ทำไมตอนครบ 4 วินาทีจึงซ้อนกันพอดี?</summary>
<p>สี่เหลี่ยมคางหมูทั้งสองรูปกว้าง 4 วินาทีเท่ากัน ด้านตั้งที่สูง 2 และ 6 เมตรต่อวินาทีเพียงสลับซ้ายขวา เมื่อพลิกรูป ขอบจึงตรงกันทุกด้าน ทั้งสองคันมีอัตราเร็วเฉลี่ย (2 + 6) ÷ 2 = 4 เมตรต่อวินาที และวิ่งได้ <strong>4 × 4 = 16 เมตร</strong> เท่ากัน</p>
</details>

[ย้อนดู EP06 · รถวิ่งอยู่แล้วเร่งต่อ](../trapezoid-motion/index.md)

[ต่อไป EP08 · รถเร่ง วิ่งคงที่ แล้วชะลอจนหยุด ลองทายระยะทางรวม](../three-stage-motion/index.md)
