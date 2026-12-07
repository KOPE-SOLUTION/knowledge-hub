---
title: ตัวต้านทานคืออะไร? ลองเทียบท่อน้ำสองท่อ
description: ห้องทดลองวงจร EP01.1 ปล่อยน้ำผ่านท่อปกติและท่อที่มีช่วงแคบ เทียบปริมาณน้ำในเวลาเท่ากัน แล้วไปลองเปลี่ยนตัวต้านทานใน EP01
hide:
  - toc
---

# ตัวต้านทานคืออะไร?

**ห้องทดลองวงจร · EP01.1** ตัวต้านทานช่วยจำกัดกระแสไฟฟ้า ลองนึกภาพน้ำไหลผ่านท่อ ถ้าท่อข้างหนึ่งมีช่วงแคบลง แก้วไหนจะได้น้ำมากกว่ากันครับ?

<link rel="stylesheet" href="lab.css">
<div id="water-lab">
  <div class="water-heading"><strong>เทียบปริมาณน้ำในแก้ว</strong><span>เวลา <b id="water-time">0.0</b> / 4.2 วินาที</span></div>
  <p class="water-conditions">แก้วขนาดเท่ากัน · ความต่างความดันระหว่างต้นท่อกับปลายท่อเท่ากันทั้งสองฝั่ง</p>
  <svg viewBox="10 46 420 267" role="img" aria-labelledby="pipe-title pipe-desc">
    <title id="pipe-title">ท่อปกติทางซ้ายและท่อที่มีช่วงแคบทางขวา</title>
    <desc id="pipe-desc">น้ำจากแต่ละท่อไหลลงแก้วของตัวเอง เทียบปริมาณน้ำได้จากขีดที่ระดับเดียวกันบนแก้วทั้งสองใบ</desc>
    <defs>
      <linearGradient id="pipe-wall" x2="0" y2="1"><stop stop-color="#b8e4f0"/><stop offset=".35" stop-color="#79cade"/><stop offset=".72" stop-color="#58b6d1"/><stop offset="1" stop-color="#3291b2"/></linearGradient>
    </defs>
    <g text-anchor="middle" font-size="18" font-weight="bold" fill="#18383b"><text x="112" y="69">ท่อปกติ</text><text x="316" y="69">ท่อที่มีช่วงแคบ</text></g>
    <g stroke="#397b96" stroke-width="3.5" stroke-linejoin="round" fill="url(#pipe-wall)">
      <path d="M28 88h72q34 0 34 31v63H98v-58q0-8-9-8H28Z"/>
      <path d="M234 88h75q32 0 32 31v5l-11 13v22l11 12v11h-36v-11l11-12v-22l-11-13v-1q0-7-8-7h-63Z"/>
    </g>
    <g fill="#73bdd7" stroke="#397b96" stroke-width="2"><rect x="28" y="85" width="9" height="34" rx="2"/><rect x="234" y="85" width="9" height="34" rx="2"/><rect x="94" y="177" width="44" height="7" rx="2"/><rect x="301" y="177" width="44" height="7" rx="2"/></g>
    <path d="M334 148h18l8-9" fill="none" stroke="#956221" stroke-width="1.8"/><text x="361" y="136" font-size="14" fill="#785017">ช่วงแคบ</text>
    <g fill="#e5f4ef"><rect x="63" y="228" width="107" height="68"/><rect x="269" y="228" width="107" height="68"/></g>
    <g class="water-jets" stroke="#59b9c1"><line x1="116" x2="116" y1="184" y2="295" stroke-width="13"/><line x1="323" x2="323" y1="184" y2="295" stroke-width="6"/></g>
    <g fill="#48aeb6"><rect id="cup-wide" x="63" y="296" width="107" height="0"/><rect id="cup-narrow" x="269" y="296" width="107" height="0"/></g>
    <g fill="none" stroke="#3f6769" stroke-width="3"><path d="M61 224v73h111v-73m95 0v73h111v-73"/><path d="M62 248h10m-10 20h10m196-20h10m-10 20h10" stroke-width="2"/></g>
  </svg>
  <div class="water-controls">
    <button type="button" id="water-start">ปล่อยน้ำพร้อมกัน</button>
    <p id="water-result" role="status" aria-atomic="true">กดปล่อยน้ำ แล้วจับตาขีดข้างแก้วทั้งสองใบ</p>
  </div>
  <noscript>เมื่อเปิดน้ำเป็นเวลาเท่ากัน แก้วใต้ท่อที่มีช่วงแคบจะได้น้ำน้อยกว่า เปิด JavaScript เพื่อลองปล่อยน้ำด้วยตัวเอง</noscript>
</div>
<script src="lab.js" defer></script>

ปริมาณน้ำที่ไหลผ่านต่อวินาทีเทียบได้กับปริมาณประจุไฟฟ้าที่ไหลผ่านต่อวินาที หรือ **กระแสไฟฟ้า** เมื่อแรงดันไฟฟ้าเท่ากัน ตัวต้านทานที่มีค่าความต้านทานมากกว่าจะให้กระแสไหลผ่านน้อยกว่า ค่าความต้านทานมีหน่วยเป็นโอห์ม (Ω)

[ไป EP01 · ลองเปลี่ยนตัวต้านทานแล้วอ่านกระแสบนมิเตอร์ →](../resistor/index.md){ .md-button .md-button--primary }
