import './styles/base.css';
import './styles/header.css';
import './styles/plan.css';
import './styles/map.css';

import {$} from './utils/dom.js';
import {st} from './state.js';
import {SB} from './data/sections.js';
import {renderList} from './plan/timeline.js';
import {renderTiles} from './plan/liftCheck.js';
import {fitBox,setMin} from './map/panZoom.js';
import {pick,sheet} from './map/selection.js';
import {setTab,sizeTop} from './tabs.js';

renderList();renderTiles();
sheet();

const img=$('img');
const ready=()=>{$('load').remove();if(!$('map').hidden){setMin();st.sel?pick(st.sel,true):fitBox(SB.am)}};
img.complete?ready():img.addEventListener('load',ready);
img.addEventListener('error',()=>{$('load').textContent='The map image could not load.'});
sizeTop();
setTab(location.hash==='#map'?'map':'plan');

// Offline support (see public/sw.js). Skipped in dev so edits show up straight away.
if(import.meta.env.PROD&&'serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'));
