// Map tab: section chips, the selected stop, and the bottom sheet.
import {$,esc} from '../utils/dom.js';
import {st,ui} from '../state.js';
import {C,SEC,SB,pinCol} from '../data/sections.js';
import {S} from '../data/stops.js';
import {ov,mks} from './overlay.js';
import {fitBox,fitAll,setMin} from './panZoom.js';
import {setTab} from '../tabs.js';

$('chips').innerHTML=SEC.map(([k,n,c])=>`<button data-k="${k}" aria-pressed="${k==='all'}">${c?`<i style="background:${C[c]}"></i>`:''}${n}</button>`).join('');
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setSec(b.dataset.k,true)});
export function setSec(k,fly){
  for(const b of $('chips').children)b.setAttribute('aria-pressed',b.dataset.k===k);
  for(const g of ov.querySelectorAll('[data-s]'))g.classList.toggle('dim',k!=='all'&&g.dataset.s!==k);
  if(fly)k==='all'?fitAll():fitBox(SB[k],true);
}
export function sheet(){
  const i=S.findIndex(q=>q.id===st.sel),x=S[i];
  if(!x){$('shbody').innerHTML=`<span class="pin" style="--c:${C.am}">S</span><div><span class="lbl">Start here</span><h4>Tap a stop on the map</h4><p>Or use Next stop to step through the day in order.</p></div>`;$('prev').disabled=true;$('next').disabled=false;return}
  const closed=x.need&&!st.open[x.need];
  $('shbody').innerHTML=`<span class="pin" style="--c:${pinCol(x)}">${esc(x.id)}</span><div><span class="lbl">${esc(x.t)}${closed?' · lift closed':''}</span><h4>${esc(x.h)}</h4><p>${esc(x.how)}</p></div>`;
  $('prev').disabled=i<=0;$('next').disabled=i>=S.length-1;
}
export function pick(id,fromPlan){
  st.sel=id;const x=S.find(q=>q.id===id);
  for(const o of mks)o.g.classList.toggle('on',o.x.id===id);
  for(const c of document.querySelectorAll('.st-item'))c.classList.toggle('cur',c.dataset.id===id);
  setSec(x.s);
  const b=[...x.box];if(x.sd<0)b[0]-=150;else b[2]+=120;
  fitBox(b,!fromPlan);sheet();
}
export function openMap(id){st.sel=id;ui.fitted=true;setTab('map',true);requestAnimationFrame(()=>{setMin();pick(id,true)})}
for(const o of mks)o.g.addEventListener('click',e=>{e.stopPropagation();pick(o.x.id,false)});
$('prev').onclick=()=>{const i=S.findIndex(q=>q.id===st.sel);if(i>0)pick(S[i-1].id)};
$('next').onclick=()=>{const i=S.findIndex(q=>q.id===st.sel);pick(S[Math.min(S.length-1,i+1)].id)};
