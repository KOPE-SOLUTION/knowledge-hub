# กำลังไฟไม่คงที่ มิเตอร์คิดอย่างไร?

**สูตรนี้มาจากไหน · EP19** เครื่องทำความร้อนใช้กำลังไฟ **1,000 วัตต์** ในชั่วโมงแรก แล้วลดเหลือ **500 วัตต์** ในชั่วโมงที่สอง ถ้านับเฉพาะเครื่องนี้ มิเตอร์จะเพิ่มกี่หน่วยครับ?

<div id="heater19">
<div class="read19">มิเตอร์เพิ่มขึ้น <strong id="energy19">? kWh</strong></div>
<svg viewBox="0 0 320 201" role="img" aria-labelledby="desc19">
<title id="desc19">กราฟกำลังไฟฟ้ากับเวลา</title>
<text x="5" y="18">กำลังไฟ (kW)</text><text id="clock19" x="310" y="18" text-anchor="end">2 ชั่วโมง</text>
<path stroke="#cedcd7" fill="none" d="M40 36H304M40 66H304M40 96H304M40 126H304M172 36V156M304 36V156"/>
<g id="bars19" fill="#7bdabe" visibility="hidden"><rect x="40"/><rect x="172" fill="#ffba70"/></g>
<path stroke="#123e42" fill="none" d="M40 31V156H310"/>
<path id="step19" stroke="#557071" stroke-dasharray="3 3"/>
<path id="first19" stroke="#00735f" stroke-width="3"/>
<path id="second19" stroke="#b94708" stroke-width="3"/>
<circle id="dot19" r="5" stroke="#123e42" stroke-width="2" fill="#ffce45" visibility="hidden"/>
<g text-anchor="end"><text x="32" y="41">2</text><text x="32" y="71">1.5</text><text x="32" y="101">1</text><text x="32" y="131">0.5</text><text x="32" y="161">0</text></g>
<g text-anchor="middle"><text x="40" y="174">0</text><text x="172" y="174">1</text><text x="304" y="174">2</text><text x="172" y="196">เวลา (ชั่วโมง)</text></g>
</svg>
<div id="quiz19">
<div class="actions19"><button data-answer="1">1 หน่วย</button><button data-answer="1.5">1.5 หน่วย</button><button data-answer="2">2 หน่วย</button></div>
<button id="show19">ดูเฉลยและลองเลื่อนเอง</button>
</div>
<div id="answer19" hidden>
<div id="reply19" tabindex="-1"></div>
<div id="calc19"></div>
<label for="p1-19">ชั่วโมงแรก <strong id="w119"></strong></label>
<input id="p1-19" type="range" min="0" max="2000" step="100" value="1000">
<label for="p2-19">ชั่วโมงที่สอง <strong id="w219"></strong></label>
<input id="p2-19" type="range" min="0" max="2000" step="100" value="500">
<div class="actions19"><button id="play19">ดูมิเตอร์เดิน</button><button id="swap19">สลับชั่วโมง</button></div>
<button id="reset19">กลับไปทายใหม่</button>
</div>
</div>

## ถ้าสลับสองชั่วโมง ผลจะเปลี่ยนไหม?

กด **ดูมิเตอร์เดิน** แล้วสังเกตเลขเมื่อครบชั่วโมงแรก จากนั้นกด **สลับชั่วโมง** แล้วเล่นอีกครั้ง ลองเทียบทั้งเลขที่ชั่วโมงแรกและยอดตอนจบครับ

ลองเลื่อนชั่วโมงที่สองลงไปที่ **0 วัตต์** ด้วยครับ ดูว่าพอปิดเครื่องแล้ว เลขที่สะสมไว้ในชั่วโมงแรกหายไปไหม

??? note "ทำไมถึงบวกพื้นที่สองสีเข้าด้วยกันได้?"
    กราฟนี้กำหนดให้กำลังไฟคงที่ภายในแต่ละชั่วโมง ความสูงของแต่ละสีคือกำลังไฟในหน่วยกิโลวัตต์ ความกว้างคือเวลาที่เปิดใช้

    - สีเขียว 1 kW × 1 ชั่วโมง = 1 kWh
    - สีส้ม 0.5 kW × 1 ชั่วโมง = 0.5 kWh

    พลังงานรวมเท่ากับ **1 + 0.5 = 1.5 kWh หรือ 1.5 หน่วย** สลับชั่วโมงแล้วพื้นที่รวมยังเท่าเดิม เพราะแต่ละช่วงยาวหนึ่งชั่วโมงเท่ากัน

    ถ้าช่วงเวลายาวไม่เท่ากัน ให้คูณกำลังไฟของแต่ละช่วงด้วยเวลาของช่วงนั้นก่อน แล้วค่อยบวกพลังงานเข้าด้วยกันครับ

ย้อนดู [EP18 มิเตอร์ไฟนับหน่วยอย่างไรเมื่อกำลังไฟคงที่](../electricity-meter/index.md)

ต่อไป [EP20 กำลังไฟเปลี่ยนตลอดเวลา มิเตอร์คิดอย่างไร](../continuous-power/index.md)
