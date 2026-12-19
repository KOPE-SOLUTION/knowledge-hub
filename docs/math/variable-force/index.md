# ดึงกล่อง 4 เมตร ได้งานกี่จูล?

**สูตรนี้มาจากไหน · EP21** ลากกล่องไปทางขวา แรงดึงเริ่มที่ 2 นิวตัน แล้วเพิ่มขึ้นเท่า ๆ กันทุกเมตรจนถึง 6 นิวตัน แรงดึงมีทิศเดียวกับการเคลื่อนที่ตลอดทาง

<div id="force21">
<div class="read21"><span id="distance21"></span><strong id="forceValue21"></strong></div>
<svg viewBox="0 0 340 294" role="img" aria-labelledby="title21">
<title id="title21">กราฟแรงดึงกับตำแหน่ง</title>
<path d="M40 62H280" stroke="#103f43" stroke-width="2"/>
<g id="cart21"><rect x="-18" y="16" width="36" height="34" rx="4" fill="#f4a54d"/><path d="M-4 16h8v14h-8Z" fill="#ffedc7"/><circle cx="-11" cy="55" r="6"/><circle cx="11" cy="55" r="6"/><path id="arrow21" fill="#b34109"/></g>
<text x="10" y="86">แรงดึง (N)</text>
<path d="M40 98H280V242M40 146H280M40 194H280M160 146V242" stroke="#c1d7cf" fill="none"/>
<rect id="base21" x="40" y="194" height="48" fill="#81dfbb"/>
<path id="top21" fill="#ffb45e"/>
<path d="M40 92V242H302" stroke="#123e42" fill="none" stroke-width="2"/>
<path d="M40 194L280 98" stroke="#006e61" stroke-width="3" fill="none"/>
<path id="guide21" stroke="#863600" stroke-dasharray="4 3" fill="none"/>
<circle id="point21" r="6" fill="#bb4300"/>
<g text-anchor="end"><text x="30" y="103">6</text><text x="30" y="151">4</text><text x="30" y="199">2</text></g>
<g text-anchor="middle"><text x="40" y="262">0</text><text x="100" y="262">1</text><text x="160" y="262">2</text><text x="220" y="262">3</text><text x="280" y="262">4</text><text x="160" y="287">ตำแหน่ง (m)</text></g>
</svg>
<label for="x21">ลากกล่องหรือเลื่อนระยะทาง</label>
<input id="x21" type="range" min="0" max="4" step="0.1" value="2">
<div class="actions21"><button data-x="0">เริ่มต้น</button><button data-x="2">2 เมตร</button><button data-x="4">4 เมตร</button></div>
<div id="quiz21"><strong>เมื่อครบ 4 เมตร แรงดึงทำงานกี่จูล?</strong>
<div class="actions21"><button data-j="8">8 J</button><button data-j="16">16 J</button><button data-j="24">24 J</button></div>
<button id="show21">ดูเฉลย</button></div>
<div id="answer21" hidden>
<div tabindex="-1" id="reply21"></div>
<div id="calc21" aria-live="polite"></div>
<button id="reset21">ทายอีกครั้ง</button></div>
</div>

## ทำไมต้องบวกสองสี?

สีเขียวคือส่วนที่คิดจากแรงเริ่มต้น 2 นิวตันตลอดทาง ส่วนสีส้มคืองานที่เพิ่มขึ้นเมื่อเราดึงแรงขึ้น ลองกดเฉลยแล้วเลื่อนกลับไปที่ 2 เมตร ดูว่าสองส่วนนี้เปลี่ยนอย่างไรครับ

??? note "ดูวิธีแทนค่าที่ระยะ 4 เมตร"
    ความสูงของสามเหลี่ยมคือแรงที่เพิ่มขึ้น 6 − 2 = 4 นิวตัน

    - สี่เหลี่ยมสีเขียว 4 × 2 = 8 จูล
    - สามเหลี่ยมสีส้ม ½ × 4 × 4 = 8 จูล

    รวมเป็น **16 จูล** โดย 1 นิวตัน × 1 เมตร = 1 จูล

    อีกวิธีคือหาพื้นที่สี่เหลี่ยมคางหมู เนื่องจากกราฟเป็นเส้นตรง แรงเฉลี่ยจึงเท่ากับ (2 + 6) ÷ 2 = 4 นิวตัน คูณระยะ 4 เมตร ได้ 16 จูลเช่นกัน

ย้อนดู [EP20 พื้นที่ใต้กราฟกำลังไฟ](../continuous-power/index.md)
