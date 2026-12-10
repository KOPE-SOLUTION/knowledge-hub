---
title: รถวิ่งเร็วเท่าไหร่ ณ จุด A?
description: ทดลองเลื่อนจุด B เข้าหา A บนกราฟตำแหน่ง–เวลา แล้วอ่านความเร็วขณะหนึ่งจากเส้นสัมผัส
hide:
  - toc
---

# รถวิ่งเร็วเท่าไหร่ ณ จุด A?

ใน Formula EP10 เราซูมดูช่วงที่รถกำลังเร่ง ตำแหน่งของรถในช่วงนี้คือ **s = t²** ที่เวลา 1 วินาที รถอยู่ที่ตำแหน่ง 1 เมตร เราตรึงจุด A ไว้ตรงนี้ แล้วลองหาว่าขณะนั้นรถวิ่งเร็วเท่าไหร่ครับ

<div id="secant10" style="max-width:32rem">
  <svg viewBox="0 0 360 260" style="display:block;width:100%;height:auto" role="img" aria-label="กราฟตำแหน่งเทียบเวลา จุด A คงที่ เส้นประคือเส้นสัมผัส เส้นทึบเชื่อม A กับ B">
    <defs><clipPath id="ep10-area"><rect x="40" y="24" width="290" height="186"/></clipPath></defs>
    <g fill="none" stroke="currentColor" opacity=".18"><path d="M40 170H330 M40 130H330 M40 90H330 M40 50H330 M168 30V210 M296 30V210"/></g>
    <path d="M40 30V210H332" stroke="currentColor" fill="none"/>
    <g fill="currentColor" font-size="13"><text x="10" y="18">ตำแหน่ง (เมตร)</text><text x="20" y="174">1</text><text x="20" y="54">4</text><text x="35" y="229">0</text><text x="164" y="229">1</text><text x="292" y="229">2</text><text x="248" y="251">เวลา (วินาที)</text></g>
    <g clip-path="url(#ep10-area)" fill="none"><path d="M40 210 Q180.8 210 321.6 16.4" stroke="#218a80" stroke-width="4"/><path d="M104 210 L328 70" stroke="#b8752d" stroke-dasharray="6 4" stroke-width="3"/><path id="ep10-line" stroke="#aa63a3" stroke-width="2.5"/></g>
    <circle cx="168" cy="170" r="5" fill="#218a80"/><text x="148" y="162" fill="currentColor">A</text>
    <g id="ep10-b" style="touch-action:none;cursor:grab"><circle r="23" fill="transparent"/><circle r="7" fill="none" stroke="#aa63a3" stroke-width="3"/><text x="9" y="-7" fill="currentColor">B</text></g>
  </svg>
  <p>ลากวงกลม B หรือเลื่อนแถบไปทางซ้าย ดูว่าเส้นเชื่อมสีม่วงเข้าใกล้เส้นสัมผัสประสีส้มอย่างไร</p>
  <label for="ep10-time"><strong>เวลาที่จุด B (วินาที)</strong></label>
  <input id="ep10-time" type="range" min="1" max="2" step=".01" value="2" style="display:block;width:100%;height:44px">
  <output for="ep10-time" id="ep10-read"></output>
  <noscript>เปิด JavaScript เพื่อเลื่อนจุด B บนกราฟ</noscript>
</div>
<script src="lab.js" defer></script>

ลองหยุดที่ B = 1.50 และ 1.10 วินาที ก่อนเลื่อนไปถึง A คุณคิดว่าความชันกำลังเข้าใกล้ค่าไหน?

<details><summary>ดูเฉลยและวิธีคิด</summary><p>เมื่อ B อยู่ที่ 2 วินาที ความเร็วเฉลี่ยคือ (4 − 1) ÷ (2 − 1) = 3 เมตร/วินาที พอเลื่อน B มาอยู่ที่ 1.50 และ 1.10 วินาที จะได้ 2.50 และ 2.10 เมตร/วินาที ตามลำดับ</p><p>เมื่อ B เข้าใกล้ A ความชันเข้าใกล้ 2 ดังนั้นที่เวลา 1 วินาที รถวิ่งเร็ว <strong>2 เมตร/วินาที</strong> ค่านี้คือความชันของเส้นสัมผัสที่ A เมื่อจุดซ้อนกัน ช่วงเวลาเป็นศูนย์ เราจึงอ่านค่าจากลิมิตของความชัน</p></details>

[ย้อนดู EP09 · เลือกสองจุดเพื่อหาความเร็วเฉลี่ย](../position-slope/index.md)

