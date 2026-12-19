# กำลังไฟเปลี่ยนตลอดเวลา มิเตอร์คิดอย่างไร?

**สูตรนี้มาจากไหน · EP20** เครื่องทำความร้อนเริ่มที่ 0.5 กิโลวัตต์ แล้วค่อย ๆ เพิ่มกำลังไฟตามเส้นโค้งจนถึง 2 กิโลวัตต์ เมื่อครบ 2 ชั่วโมง มิเตอร์จะเพิ่มกี่หน่วยครับ?

<div id="heater20">
<div class="read20">ค่าประมาณจากแท่ง <strong id="energy20" aria-live="polite"></strong></div>
<svg viewBox="0 0 320 202" role="img" aria-labelledby="desc20">
<title id="desc20">กราฟกำลังไฟกับเวลา</title>
<text x="5" y="18">กำลังไฟ (kW)</text><text x="312" y="18" text-anchor="end">P(t) = 0.5 + 0.375t²</text>
<path stroke="#d0ddd7" fill="none" d="M40 36H304M40 66H304M40 96H304M40 126H304M172 36V156M304 36V156"/>
<path fill="#ffb45e" d="M40 156V126Q172 126 304 36V156Z"/>
<g id="bars20" fill="#69d6b5"></g>
<path stroke="#123e42" fill="none" d="M40 31V156H309"/>
<path stroke="#a64008" stroke-width="2.4" fill="none" d="M40 126Q172 126 304 36"/>
<g id="dots20" fill="#006351"></g>
<g text-anchor="end"><text x="32" y="41">2</text><text x="32" y="71">1.5</text><text x="32" y="101">1</text><text x="32" y="131">0.5</text><text x="32" y="161">0</text></g>
<g text-anchor="middle"><text x="40" y="174">0</text><text x="172" y="174">1</text><text x="304" y="174">2</text><text x="172" y="196">เวลา (ชั่วโมง)</text></g>
</svg>
<div class="legend20"><span>สีเขียว · พื้นที่ที่นับได้</span><span>สีส้ม · ส่วนที่ขาด</span></div>
<label for="n20">จำนวนแท่ง <strong id="count20"></strong></label>
<input id="n20" type="range" min="2" max="64" step="1" value="2">
<div class="actions20" aria-label="เลือกจำนวนแท่ง" role="group"><button data-n="2">2</button><button data-n="4">4</button><button data-n="8">8</button><button data-n="16">16</button><button data-n="32">32</button><button data-n="64">64</button></div>
<div id="step20"></div>
<div id="quiz20" role="group" aria-labelledby="question20">
<strong id="question20">ครบ 2 ชั่วโมง ใช้ไฟจริงกี่หน่วย?</strong>
<div class="actions20"><button data-answer="1.5">1.5 หน่วย</button><button data-answer="2">2 หน่วย</button><button data-answer="2.5">2.5 หน่วย</button></div>
<button id="show20">ดูเฉลย</button>
</div>
<div id="answer20" hidden>
<div id="reply20" tabindex="-1"></div>
<div id="calc20"></div>
<button id="reset20">กลับไปทายใหม่</button>
</div>
</div>

## ทำไมยิ่งแบ่งถี่ ค่าก็ยิ่งใกล้?

ลองกด **2 → 4 → 8 → 16** แล้วดูส่วนสีส้มครับ จุดเขียวคือกำลังไฟตอนต้นช่วง เราใช้ค่านั้นเป็นความสูงตลอดความกว้างของแท่ง แต่กำลังไฟในตัวอย่างนี้ยังเพิ่มขึ้น แท่งจึงอยู่ใต้เส้นโค้งเสมอ

เมื่อแบ่งเวลาให้สั้นลง แต่ละแท่งตามเส้นโค้งได้ใกล้ขึ้น ลองเลื่อนไปถึง **64 แท่ง** แล้วดูว่ายังขาดอีกเท่าไร

??? note "ลองแทนค่าตอนมี 2 แท่ง"
    ในตัวอย่างนี้ t คือเวลาที่ผ่านไปในหน่วยชั่วโมง และ P(t) = 0.5 + 0.375t² คือกำลังไฟในหน่วยกิโลวัตต์

    - ชั่วโมงแรก ใช้ค่าที่ t = 0 ได้ P(0) = 0.5 kW
    - ชั่วโมงที่สอง ใช้ค่าที่ t = 1 ได้ P(1) = 0.875 kW

    แต่ละแท่งกว้าง 1 ชั่วโมง รวมได้ **0.5 × 1 + 0.875 × 1 = 1.375 kWh** นี่เป็นค่าประมาณจากขอบซ้ายของทั้งสองแท่ง

??? note "เฉลยด้วยอินทิกรัล หาพลังงานสะสมได้อย่างไร?"
    เมื่อแบ่งช่วงเวลาให้เล็กลงเรื่อย ๆ ผลรวมพื้นที่แท่งจะเข้าใกล้พื้นที่ใต้กราฟ ค่าที่ผลรวมเข้าใกล้นี้คืออินทิกรัลของกำลังไฟตามเวลา

    **E = ∫₀² (0.5 + 0.375t²) dt**

    พลังงานสะสมจากเวลา 0 ถึง t ชั่วโมง คือ 0.5t + 0.125t³ เพราะเมื่อหาอนุพันธ์จะได้กำลังไฟตามสมการเดิม

    แทน t = 2 ได้ 0.5 × 2 + 0.125 × 2³ = 1 + 1 = **2 kWh หรือ 2 หน่วย** ที่ t = 0 พลังงานสะสมเป็นศูนย์

    แบบจำลองนี้ใช้แท่งเพื่ออธิบายการสะสมพลังงาน มิเตอร์จริงอาจใช้วิธีวัดและสะสมพลังงานต่างจากการประมาณด้วยขอบซ้ายในภาพครับ

ย้อนดู [EP19 กำลังไฟคงที่ทีละชั่วโมง](../variable-power/index.md) หรือทบทวน [EP14 นับขาดกับนับเกิน](../left-right-area/index.md)

ต่อไป [EP21 ดึงกล่อง 4 เมตร ได้งานกี่จูล](../variable-force/index.md)
