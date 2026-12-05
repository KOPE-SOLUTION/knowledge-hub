---
title: สี่เหลี่ยมคางหมู ทำไมต้องเฉลี่ยฐานทั้งสอง?
description: ทดลองหมุนชิ้นสีส้มครึ่งรอบ แล้วดูว่าทำไมพื้นที่สี่เหลี่ยมคางหมูจึงเท่ากับค่าเฉลี่ยของฐานคู่ขนานคูณความสูง ใน KOPE Formula EP03
social_image: math/trapezoid/preview.png
social_image_alt: สี่เหลี่ยมคางหมูสองชิ้นประกบเป็นสี่เหลี่ยมด้านขนาน ฐานรวม 12 หน่วย สูง 3 หน่วย
hide:
  - toc
---

# สี่เหลี่ยมคางหมู ทำไมต้องเฉลี่ยฐานทั้งสอง?

<div id="trapezoid-lab" class="tz-lab">
  <link rel="stylesheet" href="lab.css">
  <p class="tz-invite">แตะชิ้นสีส้มแล้วลากโค้งตามลูกศร ให้ขอบประกบกับชิ้นสีเขียวพอดี หรือใช้แถบเลื่อนใต้ภาพ</p>
  <svg id="tz-board" viewBox="0 -28 600 408" role="img" aria-labelledby="tz-title tz-desc">
    <title id="tz-title">หมุนสี่เหลี่ยมคางหมูรอบจุดกลางของขอบเอียง</title>
    <desc id="tz-desc">ชิ้นสีส้มซ้อนอยู่บนชิ้นสีเขียว แต่ละชิ้นมีฐานคู่ขนานยาว 4 และ 8 หน่วย สูง 3 หน่วย เมื่อหมุนครึ่งรอบ ทั้งคู่ประกบกันเป็นสี่เหลี่ยมด้านขนาน</desc>
    <defs>
      <pattern id="tz-grid" width="34" height="34" x="62" y="189" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="#dae4d9" stroke-width="1.4"/></pattern>
    </defs>
    <rect x="0" y="-28" width="600" height="408" fill="#fbfaf3"/>
    <rect x="0" y="-28" width="600" height="408" fill="url(#tz-grid)"/>
    <polygon id="tz-target" points="538,189 266,189 334,291 470,291" stroke="#897866" fill="#f4eee2" fill-opacity=".55" stroke-width="2.5" stroke-dasharray="8 7"/>
    <polygon points="62,291 334,291 266,189 130,189" fill="#9bcfba" stroke="#24584e" stroke-width="3.5" stroke-linejoin="round"/>
    <g id="tz-piece">
      <polygon points="62,291 334,291 266,189 130,189" fill="#efa66f" stroke="#804321" stroke-width="3.5" stroke-linejoin="round"/>
      <g fill="#8a4929" pointer-events="none"><circle cx="164" cy="241" r="3"/><circle cx="176" cy="241" r="3"/><circle cx="188" cy="241" r="3"/></g>
    </g>
    <g id="tz-initial" class="tz-notes" text-anchor="middle">
      <path d="M177 167 A141 141 0 0 1 328 101 M313 91l15 10-16 6" fill="none" stroke="#935027" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="192" y="181">4</text><text x="188" y="328">8</text>
    </g>
    <g id="tz-joined" class="tz-notes" visibility="hidden">
      <path d="M130 161v12m0 -6h136m0 -6v12m0 -6h272m0 -6v12 M62 309v12m0 -6h408m0 -6v12" fill="none" stroke="#345b60" stroke-width="2.5"/>
      <g text-anchor="middle"><text x="198" y="151">4</text><text x="402" y="151">8</text><text x="267" y="353">ฐานรวม 12</text></g>
      <path d="M405 189v102m0 -12h12v12" fill="none" stroke="#683951" stroke-width="2.7" stroke-dasharray="6 3"/>
      <text x="413" y="250">สูง 3</text>
    </g>
    <circle cx="300" cy="240" r="7" fill="#fffdf5" stroke="#203f40" stroke-width="3" pointer-events="none"/>
  </svg>
  <div class="tz-controls">
    <label for="tz-angle">มุมหมุน <output id="tz-read" for="tz-angle" aria-live="off">0°</output></label>
    <input id="tz-angle" type="range" min="0" max="180" step="1" value="0">
    <button id="tz-toggle" type="button">หมุนให้ดู</button>
  </div>
  <p id="tz-status" role="status">สองชิ้นซ้อนกันอยู่ ลองหมุนชิ้นสีส้มครึ่งรอบ</p>
  <div class="tz-formula">
    <span>พื้นที่สี่เหลี่ยมคางหมูหนึ่งชิ้น</span>
    <b aria-hidden="true">A = <span class="tz-frac"><span>a + b</span><span>2</span></span> × h</b>
    <span class="tz-sr">พื้นที่ เท่ากับ ฐานทั้งสองบวกกัน หารสอง แล้วคูณความสูง</span>
  </div>
  <noscript>เปิด JavaScript เพื่อหมุนรูป หรืออ่านวิธีหาพื้นที่ด้านล่างได้เลย</noscript>
</div>
<script src="lab.js" defer></script>

## จากสองชิ้นกลับมาที่ชิ้นเดียว

ฐานคู่ขนานของชิ้นเดิมยาว **4 และ 8 หน่วย** เมื่อหมุนชิ้นที่เท่ากันมาประกบ ด้านสั้นของชิ้นหนึ่งจะต่อกับด้านยาวของอีกชิ้น ฐานของสี่เหลี่ยมด้านขนานจึงยาว **4 + 8 = 12 หน่วย** ส่วนความสูงตั้งฉากยังเท่ากับ **3 หน่วย**

พื้นที่สองชิ้นรวมกันได้ **12 × 3 = 36 ตารางหน่วย** ชิ้นเดียวจึงมีพื้นที่ **18 ตารางหน่วย** คิดอีกทางได้ว่า ฐานเฉลี่ยยาว **(4 + 8) ÷ 2 = 6 หน่วย** แล้วคูณความสูง 3 ได้คำตอบเดียวกัน

[ย้อนดู EP02 · ทำไมพื้นที่สี่เหลี่ยมด้านขนานเท่ากับฐาน × สูง?](../parallelogram/index.md)

**บทถัดไป** · [EP04 เลื่อนเวลาแล้วหาระยะทางจากพื้นที่ใต้กราฟ](../speed-area/index.md)
