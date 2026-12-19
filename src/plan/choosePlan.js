// Plan 1 (Whistler only) / Plan 2 (both mountains) switch.
import {$} from '../utils/dom.js';
import {st,save,inPlan} from '../state.js';
import {S} from '../data/stops.js';
import {ov,mks} from '../map/overlay.js';
import {setSec,getSec,sheet} from '../map/selection.js';
import {renderList} from './timeline.js';
import {renderTiles} from './liftCheck.js';

export function applyPlan(){
  for(const b of document.querySelectorAll('[data-plan]'))b.setAttribute('aria-pressed',+b.dataset.plan===st.plan);
  for(const g of ov.querySelectorAll('[data-pl]'))g.style.display=(+g.dataset.pl===0||+g.dataset.pl===st.plan)?'':'none';
  const fb=$('chips').querySelector('[data-k="fb"]');if(fb)fb.hidden=st.plan===1;
  if(st.plan===1&&getSec()==='fb')setSec('all');
  if(st.sel&&!inPlan(S.find(q=>q.id===st.sel)))st.sel=null;
  for(const o of mks)o.g.classList.toggle('on',o.x.id===st.sel);
  renderList();renderTiles();sheet();
}
export function setPlan(p){st.plan=p;save();applyPlan()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-plan]');if(b)setPlan(+b.dataset.plan)});
