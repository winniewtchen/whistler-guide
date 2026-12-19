// Plan / Map tabs. The tab is mirrored in the URL hash (#plan, #map).
import {$} from './utils/dom.js';
import {st,ui} from './state.js';
import {SB} from './data/sections.js';
import {apply,fitBox,setMin} from './map/panZoom.js';
import {pick} from './map/selection.js';

export function setTab(t,push){
  st.tab=t;
  $('t-plan').setAttribute('aria-selected',t==='plan');$('t-map').setAttribute('aria-selected',t==='map');
  $('plan').hidden=t!=='plan';$('map').hidden=t!=='map';
  if(push&&location.hash!=='#'+t)history.replaceState(null,'','#'+t);
  if(t==='map'){sizeTop();requestAnimationFrame(()=>{setMin();if(!ui.fitted){ui.fitted=true;st.sel?pick(st.sel,false):fitBox(SB.am)}else apply()})}
  else window.scrollTo(0,0);
}
$('t-plan').onclick=()=>setTab('plan',true);
$('t-map').onclick=()=>setTab('map',true);
export function sizeTop(){document.documentElement.style.setProperty('--top',$('top').getBoundingClientRect().bottom+'px')}
addEventListener('resize',sizeTop);
addEventListener('hashchange',()=>setTab(location.hash==='#map'?'map':'plan'));
