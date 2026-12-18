# EP14 — นับขาดกับนับเกิน

รถวิ่งตามกราฟเดิมจาก [EP13](../curved-velocity-area/index.md) เป็นเวลา 2 วินาที ถ้าใช้ 4 แท่งเท่ากัน **วัดความสูงจากขอบไหนจะได้ระยะทางเกินจริง?**

<div id="area14">
<div class="pick14" role="group" aria-label="เลือกขอบที่ใช้วัดความสูง">
<button type="button" data-edge="left" aria-pressed="false">ขอบซ้าย</button>
<button type="button" data-edge="right" aria-pressed="false">ขอบขวา</button>
</div>
<svg viewBox="0 0 360 248" role="img" aria-label="กราฟความเร็วเพิ่มจาก 1 เป็น 13 เมตรต่อวินาที">
<defs><pattern id="hatch14" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V6" stroke="#fff" stroke-width="2"/></pattern></defs>
<text x="10" y="19">ความเร็ว (เมตร/วินาที)</text><text x="342" y="19" text-anchor="end" fill="#006854">v(t) = 1 + 3t²</text>
<g id="grid14"></g>
<path fill="#c9f2df" d="M36 208V195Q186 195 336 39V208Z"/>
<g id="bars14"></g>
<path fill="none" stroke="#154036" stroke-width="1.4" d="M36 28V208H345"/>
<path fill="none" stroke="#00765f" stroke-width="3" d="M36 195Q186 195 336 39"/>
<g id="dots14"></g>
<text x="220" y="242">เวลา (วินาที)</text>
</svg>
<div class="read14" role="status" aria-live="polite" aria-atomic="true">
<strong id="result14">ลองกดขอบที่คิดว่านับเกิน</strong>
<span id="hint14">แล้วสลับไปอีกขอบ สังเกตจุดที่แตะเส้นโค้ง</span>
</div>
<div class="adjust14"><label for="count14">จำนวนแท่ง</label>
<select id="count14"><option>2</option><option selected>4</option><option>8</option><option>16</option></select>
<span id="width14">แท่งละ 0.5 วินาที</span></div>
<div id="compare14" hidden>
<div class="sums14">
<div>ขอบซ้าย<b id="lo14"></b></div><span>&lt;</span>
<div>ระยะจริง<b>10</b></div><span>&lt;</span>
<div>ขอบขวา<b id="hi14"></b></div>
</div>
<div class="unit14">ระยะทาง (เมตร)</div>
<details><summary>ดูวิธีแทนค่าของขอบที่เลือก</summary><p id="samples14"></p><p id="calc14"></p></details>
</div>
<noscript>เปิด JavaScript เพื่อสลับขอบและทดลองเปลี่ยนจำนวนแท่ง</noscript>
</div>

## ทำไมเปลี่ยนขอบแล้วคำตอบเปลี่ยน?

จุดบนเส้นโค้งบอกว่าเราเลือกความเร็วตอนไหนมาใช้แทนทั้งช่วง ตัวอย่างเช่น ช่วงแรกตั้งแต่ 0 ถึง 0.5 วินาที ความเร็วเพิ่มจาก 1 เป็น 1.75 เมตร/วินาที

- **ขอบซ้าย** ใช้ความเร็วต้นช่วง จึงนับได้เพียง 1 × 0.5 = 0.5 เมตร เหลือช่องว่างใต้เส้นโค้ง
- **ขอบขวา** ใช้ความเร็วปลายช่วง จึงนับได้ 1.75 × 0.5 = 0.875 เมตร มีส่วนยื่นเหนือเส้นโค้ง

กราฟนี้สูงขึ้นตลอด แต่ละแท่งจึงนับขาดทางซ้ายและนับเกินทางขวา ลองเพิ่มเป็น **8 แล้ว 16 แท่ง** แล้วดูว่าสองคำตอบห่างกันน้อยลงแค่ไหน

??? info "ระยะจริง 10 เมตรมาจากไหน?"
    ความเร็วเป็นบวกตลอดช่วง ระยะทางจึงเท่ากับพื้นที่ใต้กราฟความเร็ว–เวลา ปริพันธ์ไม่จำกัดเขตของ 1 + 3t² คือ t + t³ + C

    ลองแทน t = 2 และ t = 0 ใน t + t³ แล้วนำค่าปลายช่วงลบค่าต้นช่วง จะได้ (2 + 2³) − (0 + 0³) = **10 เมตร**

    ถ้ายังไม่ได้เรียนอินทิกรัล ลองดู [EP13 วิธีแบ่งพื้นที่ใต้กราฟเป็นแท่ง](../curved-velocity-area/index.md) ก่อนครับ

ต่อไป [EP15 พื้นที่กับความชัน](../area-and-slope/index.md) ลองดูรถคันเดิมตอนครบ 1 วินาที แล้วทายว่ารถกำลังวิ่งเร็วเท่าไหร่
