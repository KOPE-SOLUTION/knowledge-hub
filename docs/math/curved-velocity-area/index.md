# EP13 — ระยะทางใต้กราฟความเร็วแบบโค้ง

ต่อจาก [EP12 ความเร่งติดลบ](../negative-acceleration/index.md) ลองสลับจำนวนแท่งเพื่อประมาณระยะทางจากกราฟ **v(t) = 1 + 3t²** ในช่วง 0–2 วินาที

<div id="curve13">
<label for="bars13">จำนวนแท่ง</label>
<select id="bars13"><option>2</option><option>4</option><option>8</option><option>16</option></select>
<svg viewBox="0 0 360 205" style="display:block;width:100%;max-width:600px" role="img" aria-label="กราฟความเร็ว–เวลาและแท่งสี่เหลี่ยมใต้กราฟ">
<text x="35" y="18" fill="currentColor" font-size="13">ความเร็ว (เมตร/วินาที)</text>
<path d="M36 30V160H340" stroke="currentColor" fill="none"/>
<g id="rects13" fill="#eab36e" stroke="#8c542c"></g>
<path id="line13" stroke="#198477" stroke-width="3" fill="none"/>
<g fill="currentColor" font-size="12"><text x="15" y="43">13</text><text x="31" y="177">0</text><text x="183" y="177">1</text><text x="332" y="177">2</text><text x="252" y="196">เวลา (วินาที)</text></g>
</svg>
<p id="result13" aria-live="polite"></p>
<p id="values13"></p>
<details><summary>ดูวิธีหาค่าจริง</summary><p>อินทิเกรตความเร็วได้ t + t³ แล้วแทนขอบบนและขอบล่าง (2 + 2³) − (0 + 0³) = 10 เมตร</p></details>
</div>


พื้นที่แต่ละแท่งคือความกว้างคูณความเร็วที่ขอบซ้าย ลองเพิ่มจำนวนแท่งแล้วดูว่าค่าประมาณเข้าใกล้ 10 เมตรแค่ไหนครับ


ต่อไป [EP14 นับขาดกับนับเกิน](../left-right-area/index.md) ลองใช้จำนวนแท่งเท่าเดิม แล้วสลับจากขอบซ้ายไปขอบขวา
