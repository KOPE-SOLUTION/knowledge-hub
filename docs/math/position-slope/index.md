---
title: กราฟตำแหน่ง–เวลาบอกความเร็วอย่างไร?
description: ทดลอง KOPE Formula EP09 ลากจุด A และ B บนกราฟตำแหน่ง–เวลา ทายความเร็วเฉลี่ย แล้วเปิดดูวิธีคำนวณจากความชัน
social_image: math/position-slope/preview.png
social_image_alt: กราฟตำแหน่ง–เวลาของรถจาก EP08 มีจุด A ที่ 2 วินาทีและจุด B ที่ 5 วินาที
hide:
  - toc
---

# กราฟตำแหน่ง–เวลาบอกความเร็วอย่างไร?

รถคันเดิมจาก EP08 วิ่งไปข้างหน้าตลอดเส้นทาง คราวนี้ความสูงของจุดบอกว่ารถอยู่ห่างจากจุดเริ่มกี่เมตร ลองเลือกช่วงเวลา แล้วทายว่าระหว่างสองจุดนั้นรถวิ่งเร็วเฉลี่ยเท่าไหร่ครับ

<link rel="stylesheet" href="lab.css">
<div id="slope-lab">
  <div class="sl-panel">
    <div class="sl-heading"><strong>กราฟตำแหน่ง–เวลา</strong><span>Formula · EP09</span></div>
    <svg id="sl-plot" viewBox="0 0 390 258" role="img" aria-labelledby="sl-title sl-desc">
      <title id="sl-title">เลือกสองจุดบนกราฟการเคลื่อนที่ของรถ</title>
      <desc id="sl-desc">กราฟสูงขึ้นจาก 0 ถึง 20 เมตรใน 7 วินาที เลื่อนจุดด้วยนิ้วหรือใช้แถบเวลาสองแถบใต้กราฟ</desc>
      <text x="8" y="23" class="sl-axis-label">ตำแหน่ง (เมตร)</text>
      <path class="sl-grid" d="M38 53H353 M38 83.8H353 M38 114.6H353 M38 145.4H353 M38 176.2H353 M128 53V207 M263 53V207 M353 53V207"/>
      <path class="sl-axis" d="M38 42V207H365"/>
      <g class="sl-ticks" text-anchor="end"><text x="29" y="211">0</text><text x="29" y="180">4</text><text x="29" y="149">8</text><text x="29" y="119">12</text><text x="29" y="88">16</text><text x="29" y="57">20</text></g>
      <g class="sl-ticks" text-anchor="middle"><text x="38" y="229">0</text><text x="128" y="229">2</text><text x="263" y="229">5</text><text x="353" y="229">7</text></g>
      <text x="365" y="250" text-anchor="end" class="sl-axis-label">เวลา (วินาที)</text>
      <path id="sl-triangle" hidden class="sl-triangle"/>
      <path d="M38 207 Q83 207 128 176.2 L263 83.8 Q308 53 353 53" class="sl-trip"/>
      <path id="sl-interval" class="sl-interval" d="M128 176.2L263 83.8"/>
      <path id="sl-chord" hidden class="sl-chord"/>
      <g class="sl-handle sl-a" data-point="a" transform="translate(128 176.2)">
        <circle class="sl-hit" r="27"/><path class="sl-stem" d="M0 0l-9 -12"/><circle class="sl-marker" cx="-11" cy="-17" r="12"/><text class="sl-letter" x="-11" y="-12">A</text><circle class="sl-dot" r="5"/>
      </g>
      <g class="sl-handle sl-b" data-point="b" transform="translate(263 83.8)">
        <circle class="sl-hit" r="27"/><path class="sl-stem" d="M0 0l9 -12"/><circle class="sl-marker" cx="11" cy="-17" r="12"/><text class="sl-letter" x="11" y="-12">B</text><circle class="sl-dot" r="5"/>
      </g>
    </svg>
    <p class="sl-hint">ลาก A หรือ B บนกราฟ หรือใช้แถบเวลา เลื่อนได้ทีละ 0.5 วินาที โดยให้ A อยู่ก่อน B</p>
    <div class="sl-row sl-a"><label for="sl-a"><span class="sl-badge">A</span> จุดเริ่มช่วง</label><output id="sl-read-a" for="sl-a">2 วินาที · 4 เมตร</output><input id="sl-a" type="range" min="0" max="7" step="0.5" value="2"></div>
    <div class="sl-row sl-b"><label for="sl-b"><span class="sl-badge">B</span> จุดสิ้นสุดช่วง</label><output id="sl-read-b" for="sl-b">5 วินาที · 16 เมตร</output><input id="sl-b" type="range" min="0" max="7" step="0.5" value="5"></div>
  </div>
  <form id="sl-form" class="sl-quiz" novalidate>
    <label for="sl-guess">จาก A ไป B รถวิ่งเร็วเฉลี่ยเท่าไหร่?</label>
    <div class="sl-answer-row"><input id="sl-guess" type="text" inputmode="decimal" autocomplete="off" placeholder="คำตอบของคุณ" aria-describedby="sl-help sl-feedback"><span>เมตร/วินาที</span></div>
    <p id="sl-help" class="sl-hint">ทายในใจหรือพิมพ์คำตอบ ถ้าหารไม่ลงตัวให้ปัดเป็นทศนิยมสองตำแหน่ง</p>
    <div class="sl-buttons"><button id="sl-reveal" type="submit" aria-expanded="false" aria-controls="sl-solution">ดูเฉลย</button><button id="sl-reset" type="button">กลับโจทย์ในคลิป</button></div>
  </form>
  <p id="sl-feedback" role="status" aria-atomic="true"></p>
  <section id="sl-solution" hidden aria-label="เฉลยและวิธีคิด">
    <h2>อ่านความชันจาก A ไป B</h2>
    <p id="sl-distance"></p><p id="sl-time"></p><p id="sl-result"></p><p id="sl-explain"></p>
  </section>
  <noscript>เปิด JavaScript เพื่อเลื่อนจุดและดูเฉลยในบททดลองนี้</noscript>
</div>
<script src="lab.js" defer></script>

[ย้อนดู EP08 · รถวิ่งสามช่วง ใน 7 วินาทีไปได้กี่เมตร?](../three-stage-motion/index.md)

[ต่อไป EP10 · จากเส้นเชื่อมสู่เส้นสัมผัส](../secant-tangent/index.md)
