(() => {
  function setup() {
    const canvas = document.querySelector('#pythagoras-board');
    if (!canvas || canvas.dataset.ready) return;
    canvas.dataset.ready = 'true';
    const ctx = canvas.getContext('2d');
    const button = document.querySelector('#pythagoras-toggle');
    const status = document.querySelector('#pythagoras-status');
    const initial = [[7,0,90],[3,3,-90],[0,3,0],[3,7,180]];
    const arranged = [[7,0,90],[7,7,180],[0,0,0],[0,7,270]];
    let shown = false;
    function grid(x,y,n,angle,color,label) {
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.fillRect(0,0,n,n);
      ctx.strokeStyle = '#426361';
      ctx.lineWidth = 0.025;
      for (let i=0;i<=n;i++) {
        ctx.beginPath();
        ctx.moveTo(i,0); ctx.lineTo(i,n);
        ctx.moveTo(0,i); ctx.lineTo(n,i);
        ctx.stroke();
      }
      ctx.translate(n/2,n/2);
      ctx.rotate(-angle);
      ctx.font = 'bold .75px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#163b3c';
      ctx.fillText(label,0,0);
      ctx.restore();
    }
    function draw(p) {
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.setTransform(56,0,0,56,14,14);
      ctx.fillStyle = '#f8f5ec';
      ctx.fillRect(0,0,7,7);
      ctx.save();
      ctx.beginPath(); ctx.rect(0,0,7,7); ctx.clip();
      if (p===0) {
        grid(0,0,3,0,'#c1dcf2','9');
        grid(3,3,4,0,'#f8c697','16');
      }
      if (p===1) grid(3,0,5,Math.atan2(3,4),'#d5ece1','25');
      initial.forEach(([x,y,a],i) => {
        const [endX,endY,endAngle] = arranged[i];
        const delta = (endAngle-a+540)%360-180;
        const theta = (a+p*delta)*Math.PI/180;
        const left=x+p*(endX-x), top=y+p*(endY-y);
        ctx.beginPath();
        ctx.moveTo(left,top);
        ctx.lineTo(left+3*Math.cos(theta),top+3*Math.sin(theta));
        ctx.lineTo(left-4*Math.sin(theta),top+4*Math.cos(theta));
        ctx.closePath();
        ctx.fillStyle = ['#edddba','#e2ca9b','#f4e6ce','#dabe91'][i];
        ctx.fill();
        ctx.strokeStyle = '#365355'; ctx.lineWidth = .045; ctx.stroke();
      });
      ctx.restore();
      ctx.strokeStyle = '#365355'; ctx.lineWidth = .055; ctx.strokeRect(0,0,7,7);
    }
    button.addEventListener('click', () => {
      const from = shown ? 1 : 0;
      shown = !shown;
      const to = shown ? 1 : 0;
      const finish = () => {
        draw(to);
        status.textContent = shown ? '9 + 16 = 25 ตร.ม. · ด้านของช่องกลางยาว 5 ม.' : 'พื้นที่ว่าง 3 × 3 = 9 ตร.ม. และ 4 × 4 = 16 ตร.ม.';
        button.textContent = shown ? 'จัดกลับเป็น 9 กับ 16 ช่อง' : 'ขยับชิ้นให้เป็น 25 ช่อง';
        button.disabled = false;
      };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
      button.disabled = true;
      const start = performance.now();
      function animate(now) {
        const progress = Math.min(1,(now-start)/900);
        draw(from+(to-from)*progress*progress*(3-2*progress));
        if(progress<1) requestAnimationFrame(animate);
        else finish();
      }
      requestAnimationFrame(animate);
    });
    draw(0);
  }
  if (typeof document$ !== 'undefined') document$.subscribe(setup);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',setup);
  else setup();
})();
