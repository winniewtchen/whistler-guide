import './styles/base.css';
import './styles/header.css';
import './styles/plan.css';
import './styles/map.css';

import {$} from './utils/dom.js';
import {st} from './state.js';
import {SB} from './data/sections.js';
import {applyPlan} from './plan/choosePlan.js';
import {fitBox,setMin} from './map/panZoom.js';
import {pick} from './map/selection.js';
import {setTab,sizeTop} from './tabs.js';

// Draws the timeline, lift tiles and map sheet for the saved plan.
applyPlan();

const img=$('img');
const ready=()=>{$('load').remove();if(!$('map').hidden){setMin();st.sel?pick(st.sel,true):fitBox(SB.am)}};
img.complete?ready():img.addEventListener('load',ready);
img.addEventListener('error',()=>{$('load').textContent='The map image could not load.'});
sizeTop();
setTab(location.hash==='#map'?'map':'plan');

// Offline support (see public/sw.js). Skipped in dev so edits show up straight away.
if(import.meta.env.PROD&&'serviceWorker' in navigator){
  addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'));
  // A newer version was just downloaded: show it now rather than on the next open.
  navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='updated')location.reload()});
}
