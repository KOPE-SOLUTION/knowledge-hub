# EP17 — รถถอย ความชันเป็นบวกหรือลบ?

วินาทีที่ 4 รถอยู่ทางขวาของจุดเริ่ม **5 เมตร** แต่กำลังถอยกลับ ลองดูจุด A บนกราฟตำแหน่งแล้วทายก่อนครับ

<div id="motion17">
<div class="heading"><span class="blue">ขวาเป็นทิศบวก →</span><output id="clock17">4.00 วิ</output></div>
<svg id="road17" viewBox="0 0 360 66" role="img" aria-label="รถอยู่ทางขวาของจุดเริ่ม 5 เมตร">
<path d="M33 39H327" stroke="#007860" stroke-width="5" stroke-linecap="round"/>
<path id="back17" stroke="#d55a0a" stroke-width="5" stroke-linecap="round"/>
<g id="marks17"></g>
<g id="car17" transform="translate(278 31)">
<path d="M-25 3V-7Q-25-11-18-12L-10-22Q-8-24-4-24H7Q11-24 14-19L20-12Q27-11 27-5V3Z" fill="#1461a8"/>
<path d="M-14-12L-7-20H-2V-12ZM2-20H8L15-12H2Z" fill="#ceeff8"/>
<rect x="20" y="-8" width="6" height="4" rx="2" fill="#ffce60"/>
<path d="M-24-6H-20" stroke="#ff805d" stroke-width="4"/>
<circle cx="-15" cy="2" r="6" stroke="#153444" stroke-width="4" fill="white"/>
<circle cx="16" cy="2" r="6" stroke="#153444" stroke-width="4" fill="white"/>
</g>
</svg>
<div class="chart">
<div class="heading"><span>ความเร็ว (ม./วินาที)</span><span id="vTitle17" class="orange">พื้นที่สะสม</span></div>
<svg id="velocity17" viewBox="0 0 360 159" role="img" aria-label="กราฟความเร็วกับเวลา">
<g id="grid17"></g>
<path d="M36 82L126 14L216 82Z" fill="#97e3c9"/>
<path id="orange17" fill="#ffbf81"/>
<path id="extra17" fill="#f18b39"/>
<path d="M36 4V120M36 82H346" stroke="#31505b" stroke-width="1.6" fill="none"/>
<path d="M36 82L126 14L216 82" stroke="#00735f" class="trace"/>
<path d="M216 82L276 116L336 82" stroke="#a8430c" class="trace"/>
<path d="M276 82V116" stroke="#843404" stroke-dasharray="3 3"/>
<circle id="vdot17" r="5" fill="#a8430c" stroke="white" stroke-width="1.6"/>
<text x="126" y="68" text-anchor="middle" fill="#004c3a">+6 ม.</text>
<text x="282" y="60" text-anchor="middle" id="neg17" fill="#9a3800"></text>
<path d="M273 65L257 88" stroke="#a8430c" stroke-width="1.5"/>
<text x="182" y="153" text-anchor="middle">เวลา (วิ)</text>
</svg>
<div id="area17" class="area"></div>
</div>
<div class="chart">
<div class="heading"><span>ตำแหน่ง (เมตร)</span><span id="range17" class="blue">เริ่มที่ 0 เมตร</span></div>
<svg id="position17" viewBox="0 0 360 156" role="img" aria-label="กราฟตำแหน่งกับเวลา จุด A ที่สี่วินาที">
<g id="axes17"></g>
<path class="trace" stroke="#185e9c" id="curve17"/>
<path id="triangle17" fill="#7a479b20" stroke="#537479" stroke-width="1.4" stroke-dasharray="4 3"/>
<path id="line17" class="trace" stroke="#764592"/>
<circle id="pointA17" r="5" fill="#155798" stroke="white" stroke-width="1.5"/>
<text id="labelA17" fill="#104b88">A</text>
<circle id="pointB17" r="5" fill="#ad4100" stroke="white" stroke-width="1.5"/>
<text id="labelB17" fill="#993500">B</text>
<text x="182" y="151" text-anchor="middle">เวลา (วิ)</text>
</svg>
</div>
<div id="quiz17">
<strong>ที่จุด A กราฟตำแหน่งมีความชันแบบไหน?</strong>
<div class="row"><button type="button" data-sign="+">บวก +</button><button type="button" data-sign="−">ลบ −</button></div>
<button class="link" type="button" id="show17">ดูเฉลยและลองเลื่อน B</button>
</div>
<div id="answer17" hidden>
<div id="reply17" tabindex="-1" role="status"></div>
<div id="result17"><div id="kind17"></div>
<div class="calc"><span id="frac17"><span id="dx17"></span><span id="dt17"></span></span><b id="slope17"></b></div>
</div>
<label for="time17" class="heading"><span>← เลื่อน B เข้าใกล้ A</span><output id="timeLabel17" for="time17"></output></label>
<input type="range" id="time17" min="400" max="450" step="1" value="450">
<div class="row"><button type="button" data-to="400">A · 4.00 วิ</button><button type="button" data-to="410">4.10 วิ</button><button type="button" data-to="450">4.50 วิ</button></div>
<div id="note17" role="status"></div>
<button class="link" type="button" id="reset17">กลับไปทายใหม่</button>
</div>
<noscript>เปิด JavaScript เพื่อทดลองเลื่อนจุด B ครับ</noscript>
</div>

## ทำไมอยู่ฝั่งบวก แต่เส้นลาดลง?

ตำแหน่งบอกว่า **รถอยู่ที่ไหน** ส่วนความชันของกราฟตำแหน่งบอกว่า **รถกำลังเคลื่อนไปทางไหนและเร็วเท่าไร** ลองแตะ 4.50 วิ แล้วสังเกตว่าพื้นที่สีส้มเพิ่มขึ้นเท่าไรเมื่อเทียบกับตอน 4.00 วิ

รถเริ่มที่ 0 เมตร ช่วงไปข้างหน้าได้พื้นที่สีเขียว 6 เมตร พอรถถอย เราต้องลบขนาดพื้นที่สีส้มออก ที่จุด A จึงเหลือ 6 − 1 = **5 เมตร** ส่วนที่ 4.50 วินาที เหลือ 6 − 1.75 = **4.25 เมตร** จุด B จึงอยู่ต่ำกว่า A

??? note "ลองแทนค่าความชันทีละขั้น"

    ความชันเส้นเชื่อม = ตำแหน่งที่เปลี่ยนไป ÷ เวลาที่ผ่านไป หรือ Δx ÷ Δt

    - **B ที่ 4.50 วิ** ได้ (4.25 − 5) ÷ (4.50 − 4) = −0.75 ÷ 0.5 = **−1.5 ม./วินาที**
    - **B ที่ 4.10 วิ** ได้ (4.81 − 5) ÷ (4.10 − 4) = −0.19 ÷ 0.1 = **−1.9 ม./วินาที**

    ทั้งสองค่าเป็นความเร็วเฉลี่ยในช่วง A ถึง B เมื่อช่วงเวลาสั้นลงเรื่อย ๆ ความชันจะเข้าใกล้ความเร็ว ณ จุด A

??? note "แล้วที่ A หาได้อย่างไร เมื่อช่วงเวลาเป็นศูนย์?"

    ให้ h เป็นเวลาที่เพิ่มจากวินาทีที่ 4 โดย 0 < h ≤ 0.5 วินาที ช่วงนี้ความเร็วเปลี่ยนเป็นเส้นตรงจาก −2 ไปถึง −2 + 2h เมตร/วินาที

    ความเร็วเฉลี่ยจึงเท่ากับค่าเฉลี่ยของความเร็วต้นกับปลาย คือ **−2 + h** เมตร/วินาที เมื่อ h เข้าใกล้ 0 ค่านี้เข้าใกล้ **−2 ม./วินาที** ตรงกับความเร็วบนกราฟด้านบนที่วินาทีที่ 4

    เมื่อเลื่อนถึง A เว็บจะแสดงเส้นสัมผัสจากค่าลิมิต เราไม่เอา 0 หาร 0 ครับ สำหรับกราฟนี้ความเร็วต่อเนื่อง จึงได้ความชันของกราฟตำแหน่ง ณ จุดนั้นเท่ากับความเร็วขณะนั้น หรือ dx/dt = v(t)

ย้อนดู [EP16 ระยะทางกับการกระจัด](../distance-and-displacement/index.md) หรือฝึกเลื่อนจุดใน [EP10 จากเส้นเชื่อมสู่เส้นสัมผัส](../secant-tangent/index.md)

ต่อไป [EP18 มิเตอร์ไฟนับหน่วยอย่างไร](../electricity-meter/index.md)
