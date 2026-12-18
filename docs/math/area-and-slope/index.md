# EP15 — พื้นที่กับความชัน

รถคันเดิมจาก [EP14](../left-right-area/index.md) วิ่งได้ **2 เมตรในวินาทีแรก** ถ้าเหลือบดูเข็มไมล์ตอนครบ 1 วินาทีพอดี จะอ่านได้เท่าไหร่ครับ?

<div id="motion15">
<div class="dial15">
<button type="button" id="play15" aria-label="เล่นการเคลื่อนที่"><span aria-hidden="true">▶</span> เล่น</button>
<label for="time15">เวลา <output id="clock15" for="time15">1.00</output> วินาที</label>
<button type="button" id="one15">ไปที่ 1 วิ</button>
</div>
<input id="time15" type="range" min="0" max="1.5" step="0.05" value="1" aria-label="เลื่อนเวลาเป็นวินาที">
<div class="ticks15" aria-hidden="true"><span>0</span><span>0.5</span><span>1</span><span>1.5 วิ</span></div>
<svg id="road15" viewBox="0 0 360 72" role="img" aria-label="รถอยู่ห่างจากจุดเริ่ม 2 เมตร">
<path d="M30 46H330" stroke="#c0d1ce" stroke-width="5" stroke-linecap="round"/>
<path id="trail15" stroke="#135ba3" stroke-width="5" stroke-linecap="round"/>
<g id="marks15"></g>
<g id="car15">
<path d="M-25 3V-7Q-25-11-18-12L-10-22Q-8-24-4-24H7Q11-24 14-19L20-12Q27-11 27-5V3Z" fill="#1461a8"/>
<path d="M-14-12L-7-20H-2V-12ZM2-20H8L15-12H2Z" fill="#ceeff8"/>
<rect x="20" y="-8" width="6" height="4" rx="2" fill="#ffce60"/>
<path d="M-24-6H-20" stroke="#ff805d" stroke-width="4"/>
<circle cx="-15" cy="2" r="6" stroke="#153444" stroke-width="4" fill="white"/>
<circle cx="16" cy="2" r="6" stroke="#153444" stroke-width="4" fill="white"/>
</g>
</svg>
<div class="plot15">
<div class="metric15"><strong>ระยะทาง</strong><b id="distance15">2 เมตร</b></div>
<svg id="position15" viewBox="0 0 360 174" role="img" aria-label="กราฟระยะทางกับเวลา">
<g id="gridS15"></g>
<path id="curveS15" class="curve15" stroke="#165fa6"/>
<g id="slope15" hidden>
<path id="triangle15" fill="#f8a53f" fill-opacity=".20" stroke="#ba4c0e" stroke-width="1.5" stroke-dasharray="4 3"/>
<g id="legs15" hidden>
<path d="M132 138H332" stroke="#006654" stroke-width="2.5"/>
<path d="M332 138V50" stroke="#bc4d08" stroke-width="2.5"/>
<rect x="240" y="114" width="42" height="21" rx="6" fill="#d1f2e6"/>
<text x="261" y="129" text-anchor="middle" fill="#00594a">1 วิ</text>
<rect x="283" y="87" width="44" height="23" rx="6" fill="#ffdfb3"/>
<text x="305" y="103" text-anchor="middle" fill="#923703">4 ม.</text>
</g>
<path id="tangent15" stroke="#d95b0b" stroke-width="3" fill="none"/>
</g>
<path class="guide15" id="guideS15"/>
<circle id="dotS15" r="5.5" fill="#14599f" stroke="white" stroke-width="2"/>
</svg>
</div>
<div id="quiz15">
<strong>ตอนครบ 1 วินาที รถวิ่งเร็วเท่าไหร่?</strong>
<div class="options15">
<button type="button" data-guess="2"><b>2</b> เมตร/วินาที</button>
<button type="button" data-guess="4"><b>4</b> เมตร/วินาที</button>
</div>
<button id="reveal15" type="button">ดูเฉลยแล้วลองเลื่อนเวลา</button>
</div>
<div id="explore15" hidden>
<div class="plot15">
<div class="metric15"><strong>ความเร็ว</strong><b id="speed15"></b></div>
<svg id="velocity15" viewBox="0 0 360 174" role="img" aria-label="กราฟความเร็วกับเวลา">
<g id="gridV15"></g>
<path id="area15" fill="#80dfb9" fill-opacity=".75"/>
<path id="curveV15" class="curve15" stroke="#b7480b"/>
<path class="guide15" id="guideV15"/>
<circle id="dotV15" r="5.5" fill="#b7480b" stroke="white" stroke-width="2"/>
</svg>
</div>
<div class="key15"><div>พื้นที่สีเขียว <b id="sum15"></b></div><div>ความชันเส้นสีส้ม <b id="rate15"></b></div></div>
<div id="reply15" role="status" tabindex="-1"></div>
<button type="button" id="retry15">ลองทายอีกครั้ง</button>
</div>
<noscript>เปิด JavaScript เพื่อเลื่อนเวลาและดูกราฟทั้งสองพร้อมกันครับ</noscript>
</div>

## ทำไม 2 กับ 4 ถึงต่างกัน?

**2 เมตรต่อวินาที** คือความเร็วเฉลี่ยตลอดวินาทีแรก เราเอาระยะที่รถวิ่งได้ 2 เมตร หารด้วยเวลา 1 วินาที แต่รถเร่งขึ้นเรื่อย ๆ เมื่อครบวินาทีแรก ความเร็วขณะนั้นจึงสูงกว่าค่าเฉลี่ย

กด **ไปที่ 1 วิ** แล้วลองอ่านกราฟสองรูปจากล่างขึ้นบนครับ

- **พื้นที่สีเขียว** ใต้กราฟความเร็วตั้งแต่ 0 ถึง 1 วินาที บอกระยะทางสะสม **2 เมตร** รถคันนี้วิ่งไปข้างหน้าตลอด จึงใช้พื้นที่นี้เป็นระยะทางได้
- **เส้นสีส้ม** สัมผัสกราฟระยะทางที่จุด (1, 2) ดูสามเหลี่ยมบนเส้นนี้ ฐานกว้าง 1 วินาที สูง 4 เมตร ความชันจึงเป็น 4 ÷ 1 = **4 เมตรต่อวินาที** นั่นคือความเร็วตอนครบวินาทีแรก

??? info "ลองแทนค่าด้วยอนุพันธ์และอินทิกรัล"
    เมื่อใช้เวลา t เป็นวินาที ระยะทาง s(t) = t + t³ เมตร และความเร็ว v(t) = 1 + 3t² เมตรต่อวินาที

    **อนุพันธ์** บอกอัตราการเปลี่ยนระยะทาง ณ ขณะหนึ่ง ได้ ds/dt = 1 + 3t² แทน t = 1 จะได้ 1 + 3 × 1² = 4 เมตรต่อวินาที

    **อินทิกรัล** รวมความเร็วตลอดช่วงเวลาเข้าด้วยกัน พื้นที่จาก 0 ถึง 1 วินาทีเท่ากับ ∫₀¹ (1 + 3t²) dt = (1 + 1³) − (0 + 0³) = 2 เมตร

    เส้นสัมผัสตอน t = 1 มีสมการ s = 4t − 2 จุด (0.5, 0) และ (1.5, 4) ที่ใช้หาความชันอยู่บนเส้นสัมผัส จึงไม่ใช่ตำแหน่งจริงของรถที่สองเวลานั้น

**ลองอีกครั้ง** เลื่อนไปที่ 0 วินาที รถยังไม่ได้เดินทางเลย แต่มีความเร็วเริ่มต้นเท่าไหร่?

ย้อนดู [EP10 เส้นสัมผัสมาจากไหน](../secant-tangent/index.md) หรือ [EP14 นับขาดกับนับเกิน](../left-right-area/index.md)

ไปต่อที่ [EP16 ระยะทางกับการกระจัด](../distance-and-displacement/index.md) ถ้ารถถอยกลับ พื้นที่ใต้แกนเวลาต้องบวกหรือลบครับ?
