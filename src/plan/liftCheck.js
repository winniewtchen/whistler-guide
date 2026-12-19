// Plan tab: lift tiles + "Your plan today" verdict + stop count on the Map tab.
import {$,esc} from '../utils/dom.js';
import {st,save,inPlan,VS} from '../state.js';
import {C} from '../data/sections.js';
import {S} from '../data/stops.js';
import {LIFTS,ICON} from '../data/lifts.js';

export function renderTiles(){
  $('tiles').innerHTML=LIFTS.filter(inPlan).map(l=>`<button class="tile" data-k="${l.k}" aria-pressed="${st.open[l.k]}" style="--c:${l.c}"><span class="n">${esc(l.n)}</span>${ICON[l.k]}<span class="st">${st.open[l.k]?'Open':'Closed'}</span></button>`).join('');
  const o=st.open,rows=[];
  rows.push(['am','Morning','Lap the Emerald trees, stop 1.']);
  rows.push(['md','Late morning',o.sym?'Symphony is open: go to stops 2 and 3.':o.har?'Symphony is closed: keep lapping Emerald and try Harmony Ridge.':'Symphony and Harmony are closed: stay on Emerald.']);
  rows.push(['pm','Afternoon',st.plan===1?(o.sym?'Back to Symphony (stop 4), then finish on Green Acres and Ego Bowl (stop 5).':'Symphony is closed: lap Green Acres and Ego Bowl on Emerald (stop 5).'):o['7th']?'7th Heaven is open: go to stops 4 and 5.':o.cry?'7th Heaven is closed: use Crystal, fallback F1.':'7th Heaven and Crystal are closed: try F2 on Jersey Cream.']);
  $('verdict').innerHTML='<span class="lbl">Your plan today</span>'+rows.map(([k,a,b])=>`<div><i style="background:${C[k]}"></i><span><b>${a}.</b> ${esc(b)}</span></div>`).join('');
  const skip=x=>x.need&&!st.open[x.need];
  for(const el of document.querySelectorAll('.st-item'))el.classList.toggle('off',!!skip(S.find(q=>q.id===el.dataset.id)));
  for(const el of document.querySelectorAll('[data-skip]'))el.hidden=!skip(S.find(q=>q.id===el.dataset.skip));
  $('count').textContent=VS().filter(x=>!skip(x)&&x.s!=='fb').length;
}
$('tiles').addEventListener('click',e=>{const b=e.target.closest('.tile');if(!b)return;st.open[b.dataset.k]=!st.open[b.dataset.k];save();renderTiles()});
