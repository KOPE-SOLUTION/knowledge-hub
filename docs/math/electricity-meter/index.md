# มิเตอร์ไฟรู้ได้อย่างไรว่าเราใช้ไฟไปกี่หน่วย?

**สูตรนี้มาจากไหน · EP18** ลองเปิดเครื่องใช้ไฟฟ้าที่กินไฟคงที่ **500 วัตต์ นาน 2 ชั่วโมง** ถ้านับเฉพาะเครื่องนี้ เลขบนมิเตอร์จะเพิ่มขึ้นกี่หน่วยครับ?

<div id="heater18">
<div class="read18">มิเตอร์เพิ่มขึ้น <strong id="energy18">? kWh</strong></div>
<svg viewBox="0 0 320 194" role="img" aria-labelledby="desc18">
<title id="desc18">กราฟกำลังไฟฟ้ากับเวลา</title>
<text x="8" y="16">กำลังไฟฟ้า (kW)</text>
<path stroke="#b9cfca" fill="none" d="M39 32H303M39 92H303M105 32V152M171 32V152M237 32V152M303 32V152"/>
<g id="bars18" fill="#36ba99"><rect x="39"/><rect x="105" fill="#ffa651"/><rect x="171"/><rect x="237" fill="#ffa651"/></g>
<path stroke="currentColor" fill="none" d="M39 28V152H308"/>
<path id="line18" stroke="#104c58" stroke-width="3" d="M39 92H171"/>
<circle id="dot18" r="5" fill="#104c58" cx="171" cy="92"/>
<g text-anchor="end"><text x="33" y="37" id="top18">1</text><text x="33" y="97" id="mid18">0.5</text></g>
<g text-anchor="middle"><text x="39" y="169">0</text><text x="105" y="169">1</text><text x="171" y="169">2</text><text x="237" y="169">3</text><text x="303" y="169">4</text></g>
<text x="310" y="189" text-anchor="end">เวลา (ชั่วโมง)</text>
</svg>
<div id="quiz18">
<div class="actions18"><button data-answer="0.5">0.5 หน่วย</button><button data-answer="1">1 หน่วย</button><button data-answer="2">2 หน่วย</button></div>
<button id="show18">ดูเฉลย</button>
</div>
<div id="answer18" hidden>
<div id="reply18" tabindex="-1"></div>
<div id="calc18"></div>
<label for="power18">กำลังไฟ <strong id="watts18"></strong></label>
<input id="power18" type="range" min="100" max="2000" step="100" value="500">
<label for="duration18">เวลา <strong id="hours18"></strong></label>
<input id="duration18" type="range" min="0" max="4" step="0.5" value="2">
<div class="actions18"><button id="play18">ดูมิเตอร์เดิน</button><button id="reset18">ทายใหม่</button></div>
</div>
</div>

## ลองทำให้มิเตอร์เพิ่มเท่าเดิม

หลังเฉลย ลองเปลี่ยนกำลังไฟเป็น **1,000 วัตต์** แล้วลดเวลาเหลือ **1 ชั่วโมง** รูปสี่เหลี่ยมสูงขึ้นแต่แคบลง พื้นที่เปลี่ยนไปไหมครับ?

??? note "พื้นที่ใต้กราฟเกี่ยวอะไรกับมิเตอร์?"
    แกนตั้งเป็นกำลังไฟฟ้าในหน่วยกิโลวัตต์ แกนนอนเป็นเวลาในหน่วยชั่วโมง แต่ละแถบสีแทนช่วงเวลาหนึ่งชั่วโมง หรือเศษของชั่วโมงสุดท้าย

    500 วัตต์ เท่ากับ 0.5 กิโลวัตต์ ชั่วโมงแรกจึงใช้ไฟ 0.5 กิโลวัตต์ชั่วโมง ชั่วโมงถัดมาใช้อีก 0.5 รวมเป็น **1 กิโลวัตต์ชั่วโมง (kWh) หรือไฟ 1 หน่วย**

    ถ้ากำลังไฟเปลี่ยนไป ให้รวมพลังงานของแต่ละช่วงเข้าด้วยกัน เหมือนการสะสมพื้นที่ใน [EP17](../slope-of-accumulated-area/index.md) แต่คราวนี้พื้นที่บอกพลังงานไฟฟ้าที่ใช้

ย้อนดู [EP17 ความชันของกราฟพื้นที่สะสม](../slope-of-accumulated-area/index.md)

ต่อไป [EP19 กำลังไฟไม่คงที่ มิเตอร์คิดอย่างไร](../variable-power/index.md)
