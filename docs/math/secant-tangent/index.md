---
title: รถวิ่งเร็วเท่าไหร่ ณ จุด A?
description: ทดลองเลื่อนจุด B เข้าหา A บนกราฟตำแหน่ง–เวลา แล้วอ่านความเร็วขณะหนึ่งจากเส้นสัมผัส
hide:
  - toc
---

# รถวิ่งเร็วเท่าไหร่ ณ จุด A?

รถเริ่มจากตำแหน่ง 0 และเร่งจากหยุดนิ่งด้วยความเร่งคงที่ ในช่วง 0–2 วินาที ตำแหน่งของรถเป็น **x = t²** เมื่อวัดเวลาเป็นวินาทีและตำแหน่งเป็นเมตร ลองตรึง A ไว้ที่ 1 วินาที แล้วเลื่อน B เข้าหา A ดูว่าความเร็วเฉลี่ยเข้าใกล้ค่าไหนครับ

<link rel="stylesheet" href="lab.css">
<div id="secant10" style="max-width:32rem">
  <svg viewBox="0 0 360 260" style="display:block;width:100%;height:auto" role="img" aria-label="กราฟตำแหน่งเทียบเวลา จุด A คงที่ เส้นประคือเส้นสัมผัส เส้นทึบเชื่อม A กับ B">
    <defs><clipPath id="ep10-area"><rect x="40" y="24" width="290" height="186"/></clipPath></defs>
    <g fill="none" stroke="currentColor" opacity=".18"><path d="M40 170H330 M40 130H330 M40 90H330 M40 50H330 M168 30V210 M296 30V210"/></g>
    <path d="M40 30V210H332" stroke="currentColor" fill="none"/>
    <g fill="currentColor" font-size="13"><text x="10" y="18">ตำแหน่ง (เมตร)</text><text x="20" y="174">1</text><text x="20" y="54">4</text><text x="35" y="229">0</text><text x="164" y="229">1</text><text x="292" y="229">2</text><text x="248" y="251">เวลา (วินาที)</text></g>
    <g clip-path="url(#ep10-area)" fill="none"><path d="M40 210 Q168 210 296 50" stroke="#218a80" stroke-width="4"/><path d="M104 210 L328 70" stroke="#b8752d" stroke-dasharray="6 4" stroke-width="3"/><path id="ep10-line" stroke="#aa63a3" stroke-width="2.5"/></g>
    <circle cx="168" cy="170" r="5" fill="#218a80"/><text x="148" y="162" fill="currentColor">A</text>
    <g id="ep10-b" transform="translate(180.8 161.6)" style="touch-action:none;cursor:grab"><circle r="34" fill="transparent"/><circle r="7" fill="none" stroke="#aa63a3" stroke-width="3"/><text x="9" y="-7" fill="currentColor">B</text></g>
  </svg>
  <p>ลากวงกลม B หรือเลื่อนแถบไปทางซ้าย ดูว่าเส้นเชื่อมสีม่วงเข้าใกล้เส้นสัมผัสประสีส้มอย่างไร</p>
  <label for="ep10-time"><strong>เวลาที่จุด B (วินาที)</strong></label>
  <input id="ep10-time" type="range" min="1" max="2" step=".01" value="1.10" style="display:block;width:100%;height:44px">
  <div class="ep10-coords"><span><b>A</b> 1 วินาที · 1 เมตร</span><span><b>B</b> <output id="ep10-coords" for="ep10-time">1.1 วินาที · 1.21 เมตร</output></span></div>
  <output id="ep10-read" for="ep10-time">ความเร็วเฉลี่ย 2.1 เมตร/วินาที</output>
  <details><summary id="ep10-how">เลข 2.1 มาจากไหน?</summary>
    <p>อ่านเวลาในแนวนอนและตำแหน่งในแนวตั้ง ความเร็วเฉลี่ยคือ <strong>ตำแหน่งที่เปลี่ยน ÷ เวลาที่ผ่านไป</strong> ลองเลื่อน B แล้วดูตัวเลขที่แทนลงในสูตร</p>
    <div id="ep10-work"><div class="ep10-equation"><span class="ep10-frac"><span id="ep10-rise">(1.21 − 1) เมตร</span><span id="ep10-run">(1.1 − 1) วินาที</span></span><span id="ep10-result">= 2.1 เมตร/วินาที</span></div>
    <p id="ep10-step">จาก A ถึง B รถขยับไป 0.21 เมตร ในเวลา 0.1 วินาที</p></div>
    <p id="ep10-limit" hidden>เมื่อ B ซ้อนกับ A ผลต่างทั้งสองเป็นศูนย์ จึงใช้การหารตรง ๆ ไม่ได้ ลองเลื่อนกลับไปที่ 1.01 วินาที ความเร็วเฉลี่ยจะเป็น 2.01 เมตร/วินาที ยิ่งช่วงเวลาแคบลง ความชันยิ่งเข้าใกล้ 2 เมตร/วินาที ซึ่งเป็นความเร็วที่ A</p>
    <button type="button" id="ep10-example">กลับไปที่ B = 1.1 วินาที</button>
  </details>
  <details><summary>ทำไมตำแหน่งของรถจึงเป็น x = t²?</summary>
    <p>ในโจทย์นี้รถเริ่มที่ 0 เมตร และเร่งสม่ำเสมอจาก 0 เป็น 4 เมตร/วินาที ภายใน 2 วินาที ความเร็วจึงเพิ่มวินาทีละ 2 เมตร/วินาที เมื่อผ่านไป t วินาที ความเร็วคือ v = 2t</p>
    <div class="ep10-plots">
      <figure><figcaption>พื้นที่ใต้กราฟความเร็ว–เวลา</figcaption>
        <svg viewBox="0 0 200 160" role="img" aria-label="สามเหลี่ยมจากเวลา 0 ถึง B ใต้กราฟความเร็ว"><text x="5" y="16">v (ม./วินาที)</text><path class="axes" d="M30 25V125H185"/><path class="area" id="ep10-area-v" d="M30 125H107V72.2Z"/><path class="curve" d="M30 125L170 29"/><text x="15" y="129">0</text><text x="15" y="33">4</text><text x="160" y="146">2 วิ</text></svg>
      </figure>
      <figure><figcaption>ตำแหน่งบนกราฟตำแหน่ง–เวลา</figcaption>
        <svg viewBox="0 0 200 160" role="img" aria-label="ความสูงของจุด B เท่ากับพื้นที่สะสมตั้งแต่รถเริ่มเคลื่อนที่"><text x="5" y="16">x (เมตร)</text><path class="axes" d="M30 25V125H185"/><path class="curve" d="M30 125 Q100 125 170 29"/><path class="height" id="ep10-height" d="M107 125V95.96"/><circle id="ep10-deep-dot" cx="107" cy="95.96" r="5"/><text x="15" y="129">0</text><text x="15" y="33">4</text><text x="160" y="146">2 วิ</text></svg>
      </figure>
    </div>
    <label for="ep10-deep-time">เวลาเดียวกันบนทั้งสองกราฟ</label>
    <input type="range" id="ep10-deep-time" min="1" max="2" step=".01" value="1.10">
    <p id="ep10-area-result">ที่ 1.1 วินาที พื้นที่ = ½ × 1.1 × 2.2 = 1.21 เมตร ตำแหน่งของ B จึงเป็น 1.21 เมตร</p>
    <p>สามเหลี่ยมมีฐาน t วินาที และสูง 2t เมตร/วินาที พื้นที่จึงเท่ากับ ½ × t × 2t = t² เมตร เมื่อรถเริ่มที่ตำแหน่ง 0 ค่านี้ก็คือตำแหน่ง x ของรถ</p>
  </details>
  <noscript>เปิด JavaScript เพื่อเลื่อนจุดและเปลี่ยนตัวเลขในสูตร</noscript>
</div>
<script src="lab.js" defer></script>

**ย้อนดูตามคำถาม**

- [EP05 · ทำไมพื้นที่ใต้กราฟความเร็ว–เวลาจึงบอกว่ารถไปได้กี่เมตร?](../accelerating-car/index.md) ใช้วิธีคิดเรื่องพื้นที่สามเหลี่ยมเหมือนกัน โดย EP05 ใช้ตัวเลข 0 ถึง 6 เมตร/วินาที ใน 4 วินาที
- [EP09 · ทำไมความชันของกราฟตำแหน่ง–เวลาจึงบอกความเร็วเฉลี่ย?](../position-slope/index.md) ลองเลือกสองจุด แล้วอ่านผลต่างของตำแหน่งและเวลา
- [EP11 · รถเร็วขึ้นเท่าไหร่ในแต่ละวินาที?](../acceleration/index.md) อ่านความเร่งจากการเปลี่ยนความเร็วบนกราฟความเร็ว–เวลา
