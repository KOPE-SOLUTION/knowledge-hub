# EP16 — ระยะทางกับการกระจัด

รถวิ่งไปทางขวา **6 เมตร** แล้วถอยกลับ **2 เมตร** ลองกดเล่นตั้งแต่ต้น แล้วดูว่ารถอยู่ตรงไหนตอนกราฟลงไปใต้เส้นศูนย์ครับ

<div id="motion16">
<div class="head16"><span id="status16">รถกำลังถอย</span><span>ทิศบวก →</span></div>
<svg id="road16" viewBox="0 0 360 76" role="img" aria-label="รถบนถนน กำหนดให้ขวาเป็นทิศบวก">
<path d="M33 44H327" stroke="#cad8d4" stroke-width="5" stroke-linecap="round"/>
<path id="out16" stroke="#00826b" stroke-width="5" stroke-linecap="round"/>
<path id="back16" stroke="#df6b1e" stroke-width="5" stroke-linecap="round"/>
<g id="marks16"></g>
<g id="car16" transform="translate(278 36)">
<path d="M-25 3V-7Q-25-11-18-12L-10-22Q-8-24-4-24H7Q11-24 14-19L20-12Q27-11 27-5V3Z" fill="#1461a8"/>
<path d="M-14-12L-7-20H-2V-12ZM2-20H8L15-12H2Z" fill="#ceeff8"/>
<rect x="20" y="-8" width="6" height="4" rx="2" fill="#ffce60"/>
<path d="M-24-6H-20" stroke="#ff805d" stroke-width="4"/>
<circle cx="-15" cy="2" r="6" stroke="#153444" stroke-width="4" fill="white"/>
<circle cx="16" cy="2" r="6" stroke="#153444" stroke-width="4" fill="white"/>
</g>
</svg>
<div class="graph16">
<div class="head16"><span>ความเร็ว</span><b id="v16">−2 ม./วินาที</b></div>
<svg id="graph16" viewBox="0 0 360 211" role="img" aria-label="กราฟความเร็วกับเวลา">
<g id="grid16"></g>
<path id="green16" fill="#8ce4c8"/>
<path id="orange16" fill="#ffbe7e"/>
<path d="M36 12V179 M36 126H346" fill="none" stroke="#31505b" stroke-width="1.7"/>
<path d="M36 126L126 34L216 126L276 172L336 126" stroke="#9caeae" stroke-dasharray="5 5" stroke-width="2.5" fill="none"/>
<path id="go16" class="trace16" stroke="#00745d"/>
<path id="reverse16" class="trace16" stroke="#b94a09"/>
<path id="guide16" stroke="#174463" stroke-dasharray="3 3" fill="none"/>
<circle id="dot16" cx="276" cy="172" r="6" fill="#114f94" stroke="white" stroke-width="2"/>
<text x="184" y="206" text-anchor="middle">เวลา (วินาที)</text>
</svg>
</div>
<div class="controls16">
<button id="play16" type="button">▶ เล่นจากต้น</button>
<label for="time16"><output id="clock16" for="time16">4.00</output> วิ</label>
<button id="reset16" type="button">เริ่มใหม่</button>
</div>
<input type="range" id="time16" min="0" max="5" step="0.05" value="4" aria-label="เลื่อนเวลาเป็นวินาที">
<div class="jump16">
<button type="button" data-to="0">0 วิ · เริ่ม</button>
<button type="button" data-to="3">3 วิ · กลับทิศ</button>
<button type="button" data-to="5">5 วิ · จบ</button>
</div>
<div id="quiz16">
<strong>ครบ 5 วินาที รถวิ่งไปทั้งหมดกี่เมตร?</strong>
<div class="pair16">
<button type="button" data-guess="4">4 เมตร</button>
<button type="button" data-guess="8">8 เมตร</button>
</div>
<button id="show16" class="link16" type="button">ดูเฉลยทั้งสองค่า</button>
</div>
<div id="answer16" hidden>
<div class="pair16">
<div>ระยะทาง<b id="distance16"></b><span id="plus16"></span></div>
<div>การกระจัด<b id="delta16"></b><span id="minus16"></span></div>
</div>
<div id="reply16" tabindex="-1" role="status"></div>
<button type="button" id="hide16" class="link16">ซ่อนเฉลยแล้วลองใหม่</button>
</div>
<noscript>เปิด JavaScript เพื่อเลื่อนเวลาและทดลองหาคำตอบครับ</noscript>
</div>

## ตอนรถถอย ค่าไหนยังเพิ่มขึ้น?

กด **3 วิ** แล้วค่อย ๆ เลื่อนไปที่ **5 วิ** สังเกตพื้นที่สีส้มใต้แกนเวลา รถยังเคลื่อนที่อยู่ ระยะทางจึงเพิ่มขึ้น แต่รถกำลังเข้าใกล้จุดเริ่ม การกระจัดไปทางขวาจึงลดลง

- **ระยะทาง** นับทุกเมตรที่วิ่งทั้งขาไปและขากลับ
- **การกระจัด** วัดจากตำแหน่งเริ่มต้นไปยังตำแหน่งสุดท้าย พร้อมบอกทิศทาง เรากำหนดให้ขวาเป็นบวก

??? note "ลองแทนค่าจากพื้นที่สามเหลี่ยมทั้งสองรูป"

    **ขาไป 0–3 วินาที** พื้นที่สีเขียวอยู่เหนือแกนเวลา คิดได้ ½ × 3 × 4 = **6 เมตร**

    **ขากลับ 3–5 วินาที** พื้นที่สีส้มมีขนาด ½ × 2 × 2 = **2 เมตร** ความเร็วเป็นลบ จึงคิดการกระจัดช่วงนี้เป็น **−2 เมตร**

    รวมระยะทางได้ 6 + 2 = **8 เมตร** ส่วนการกระจัดเท่ากับ 6 − 2 = **+4 เมตร** หรือ **4 เมตรไปทางขวา**

    ในภาษาแคลคูลัส ระยะทางคือ ∫ |v(t)| dt ส่วนการกระจัดคือ ∫ v(t) dt โดยรวมตั้งแต่วินาทีที่ 0 ถึง 5 เหมือนกัน

ย้อนดู [EP15 พื้นที่กับความชัน](../area-and-slope/index.md) หรือเทียบกับ [EP12 ความเร่งติดลบ รถถอยหลังหรือเปล่า](../negative-acceleration/index.md)

ต่อไป [EP17 รถถอย ความชันเป็นบวกหรือลบ?](../slope-of-accumulated-area/index.md)
