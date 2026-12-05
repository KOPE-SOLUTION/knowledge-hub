---
title: ทำไมพื้นที่สี่เหลี่ยมด้านขนานเท่ากับฐาน × สูง?
description: เลื่อนชิ้นสีส้มไปประกบเป็นสี่เหลี่ยมผืนผ้า แล้วดูว่าพื้นที่ของทั้งสองชิ้นรวมกันเท่าเดิมได้อย่างไร
hide:
  - toc
---

# ทำไมพื้นที่สี่เหลี่ยมด้านขนานเท่ากับฐาน × สูง?

<div class="pg-lab" id="parallelogram-lab">
  <link rel="stylesheet" href="lab.css">
  <p class="pg-invite">แตะชิ้นสีส้มแล้วลากไปทางขวา หรือใช้แถบเลื่อนใต้ภาพ ลองดูว่าขอบทั้งสองประกบกันตรงไหน</p>
  <svg viewBox="0 0 600 360" role="img" aria-labelledby="pg-title pg-desc">
    <title id="pg-title">การย้ายชิ้นส่วนของสี่เหลี่ยมด้านขนาน</title>
    <desc id="pg-desc">รูปมีฐานยาว 6 หน่วย สูงตั้งฉาก 4 หน่วย เมื่อตัดและเลื่อนชิ้นซ้ายไปทางขวา จะได้สี่เหลี่ยมผืนผ้าที่มีพื้นที่เท่าเดิม</desc>
    <defs><pattern id="pg-grid" patternUnits="userSpaceOnUse" x="72" y="58" width="50" height="50"><path d="M 50 0 H 0 V 50" fill="none" stroke="#dbe4d8" stroke-width="1.6"/></pattern></defs>
    <rect width="600" height="360" fill="#fcfbf5"/><rect width="600" height="360" fill="url(#pg-grid)"/>
    <g stroke-linejoin="round" stroke-width="2.8">
      <polygon id="pg-target" fill="none" stroke="#a77759" stroke-dasharray="6 5"/>
      <polygon id="pg-body" fill="#9bcfba" stroke="#173740"/>
      <polygon id="pg-piece" fill="#f2a571" stroke="#734326"/>
    </g>
    <path id="pg-cells" fill="none" stroke="#fffaf0" stroke-width="1.7" visibility="hidden"/>
    <g id="pg-measures" font-size="20" font-weight="600" fill="#173740">
      <path id="pg-base" fill="none" stroke="#236388" stroke-width="2.5"/>
      <text id="pg-base-label" y="317" text-anchor="middle">ฐาน 6</text>
      <path id="pg-height" fill="none" stroke="#804562" stroke-width="2.5" stroke-dasharray="5 4"/>
      <path id="pg-right-angle" fill="none" stroke="#804562" stroke-width="2"/>
      <text id="pg-height-label" y="170" fill="#65354e" paint-order="stroke" stroke="#fcfbf5" stroke-width="5">สูง 4</text>
    </g>
  </svg>
  <div class="pg-controls">
    <label for="pg-position">ตำแหน่งชิ้นสีส้ม <output id="pg-percent" for="pg-position">0%</output></label>
    <input id="pg-position" type="range" min="0" max="100" step="1" value="0">
    <button id="pg-toggle" type="button">ประกบเป็นสี่เหลี่ยมผืนผ้า</button>
  </div>
  <p class="pg-status" id="pg-status" role="status">ชิ้นสีส้มอยู่ทางซ้ายของเส้นตัดตั้งฉาก</p>
  <div class="pg-formula"><span>พื้นที่สองชิ้นรวมกัน</span><strong>6 × 4 = 24 ตารางหน่วย</strong></div>
  <noscript>เปิด JavaScript เพื่อทดลองเลื่อนชิ้นส่วนในภาพ</noscript>
</div>
<script src="geometry.js" defer></script>
<script src="lab.js" defer></script>

**บทถัดไป** · [EP03 หมุนชิ้นสีส้มเพื่อหาพื้นที่สี่เหลี่ยมคางหมู](../trapezoid/index.md)
