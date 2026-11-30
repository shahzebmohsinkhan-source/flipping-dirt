const $=i=>document.getElementById(i),f=n=>'$'+Math.round(n).toLocaleString('en-US');
// topo lines
(()=>{const s=$('topo');let h='';[[300,380,1],[900,260,2.3]].forEach(([cx,cy,sd])=>{for(let r=30;r<430;r+=26){let d='';for(let a=0;a<=72;a++){const t=a/72*6.2832,k=r*(1+.14*Math.sin(3*t+sd)+.08*Math.sin(5*t+sd*2)+.04*Math.sin(9*t));d+=(a?'L':'M')+(cx+k*1.25*Math.cos(t)).toFixed(1)+' '+(cy+k*.8*Math.sin(t)).toFixed(1)}h+=`<path pathLength="1" style="animation-delay:${r/160}s" d="${d}Z"/>`}});s.innerHTML=h})();
// calculator
const ids=['buy','sell','cost','mo','hold','goal'];
function calc(){const v=Object.fromEntries(ids.map(i=>[i,+$(i).value]));
ids.forEach((i,n)=>$('o'+(n+1)).textContent=i=='mo'?v[i]+(v[i]>1?' months':' month'):f(v[i]));
const hc=v.mo*v.hold,inv=v.buy+v.cost+hc,p=v.sell-inv,roi=p/inv;
$('profit').textContent=(p<0?'-':'')+f(Math.abs(p));$('profit').style.color=p<0?'#e08a5a':'#8fd28a';
$('roi').textContent=Math.round(roi*100)+'%';$('ann').textContent=Math.round(roi*12/v.mo*100)+'%';
const t=Math.max(v.sell,inv);$('b1').style.width=v.buy/t*100+'%';$('b2').style.width=(v.cost+hc)/t*100+'%';$('b3').style.width=Math.max(p,0)/t*100+'%';
if(p>0){const n=v.goal/p;$('need').textContent=n<=1?'1':(Math.ceil(n*10)/10).toFixed(n>=10?0:1);$('needt').textContent='flips per month ('+Math.ceil(n*12)+' per year) to earn '+f(v.goal)+' a month.'}
else{$('need').textContent='–';$('needt').textContent='Raise the sale price or lower costs to make this deal profitable.'}}
ids.forEach(i=>$(i).addEventListener('input',calc));calc();
// guide form
$('gf').addEventListener('submit',e=>{e.preventDefault();e.target.style.display='none';$('gok').style.display='block'});
// booking
const dg=$('dlg'),days=$('days'),sl=$('slots');let day='',tm='';
function pick(box,btn){box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn));return btn.textContent}
(()=>{const d=new Date();let n=0;while(n<7){d.setDate(d.getDate()+1);if(d.getDay()%6){const b=document.createElement('button');b.type='button';b.textContent=d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});b.onclick=()=>day=pick(days,b);days.append(b);n++}}
['9:00 AM','10:30 AM','1:00 PM','3:30 PM'].forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>tm=pick(sl,b);sl.append(b)})})();
document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();$('bm').textContent='';dg.showModal()}));
$('cl').onclick=()=>dg.close();
$('bf').addEventListener('submit',e=>{e.preventDefault();if(!day||!tm){$('bm').textContent='Please choose a day and a time.';$('bm').style.color='var(--clay)';return}
$('bm').style.color='var(--green)';$('bm').textContent=`You’re booked, ${$('bn').value.split(' ')[0]}! ${day} at ${tm}. A confirmation is on its way.`});
