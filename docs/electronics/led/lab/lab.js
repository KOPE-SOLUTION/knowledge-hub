const el=id=>document.getElementById(id);
function setCaption(head,body){el('caption').textContent=head;el('detail').textContent=body;}
function resistorName(r){return r===330?'330 Ω':'1 kΩ';}
function updateSimulator(r) {
 const viewer = el('sim');
 const url = new URL(circuitLinks[r]);
 url.searchParams.set('embed', '');
 url.searchParams.set('r', String(r));
 const target = el('live').open ? url.href : 'about:blank';
 if (viewer.getAttribute('src') !== target) viewer.src = target;
}
function setCircuit(r){
 const current=measuredMA[r];
 const intensity=current/measuredMA[330];
 el('halo').style.opacity=intensity**1.55;
 el('core').style.opacity=intensity;
 el('meter').textContent=current.toFixed(2);
 el('rlabel').textContent=resistorName(r);
 el('viewer').href=circuitLinks[r];el('download').href='led-'+r+'.bsc';
 if(el('live').open) updateSimulator(r);
 el('proof').src='result-'+r+'.jpg';
 el('proofCaption').textContent=resistorName(r)+' · กระแส '+current.toFixed(2)+' mA';
 document.querySelectorAll('[data-r]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.r)===r));
 setCaption(r===330?'330 Ω · หลอดสว่างกว่า':'1 kΩ · หลอดหรี่ลง',
   r===330?'กระแส '+current+' mA · ลองสลับเป็น 1 kΩ':'กระแสเหลือ '+current+' mA แม้ยังจ่ายไฟ 5 โวลต์');
}
document.querySelectorAll('[data-r]').forEach(b=>b.addEventListener('click',()=>setCircuit(Number(b.dataset.r))));
for(const [network,account] of Object.entries({youtube:'@KOPESOLUTION',tiktok:'@kope.solution',facebook:'KOPE SOLUTION',instagram:'@kope_solution'})){
 const tag=document.createElement('span'),icon=new Image();
 icon.src=network+'.svg';icon.alt=network;tag.append(icon,account);el('social').append(tag);
}
el('live').ontoggle=()=>{
 const selected=document.querySelector('button[aria-pressed="true"]').dataset.r;
 updateSimulator(selected);
};
setCircuit(330);
