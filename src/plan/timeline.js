// Plan tab: "The day" timeline of stops.
import {$,esc} from '../utils/dom.js';
import {GN,pinCol,dn} from '../data/sections.js';
import {VS} from '../state.js';
import {openMap} from '../map/selection.js';

const CHEV='<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';
export function renderList(){
  let html='',g='';
  for(const x of VS()){
    const key=x.s+(x.pl||'');
    if(key!==g){if(g)html+='</ul>';g=key;const n=GN[g];html+=`<div class="grp"><h3>${n[0]}</h3><span class="lbl">${n[1]}</span></div><ul class="tl">`}
    html+=`<li class="st-item" data-id="${x.id}" style="--c:${pinCol(x)}"><span class="pin">${esc(dn(x))}</span><div class="card">
      <button class="head" aria-expanded="false"><span class="lbl"><span>${esc(x.t)}</span><span>${x.need?`<span class="skip" data-skip="${x.id}" hidden>Lift closed</span>`:''}${CHEV}</span></span><h4>${esc(x.h)}</h4><p>${esc(x.p)}</p></button>
      <div class="more"><p class="how"><span class="lbl">How to get there</span>${esc(x.how)}</p><button class="go" data-go="${x.id}">Show on map</button></div></div></li>`;
  }
  $('list').innerHTML=html+'</ul>';
}
$('list').addEventListener('click',e=>{
  const go=e.target.closest('[data-go]');if(go){openMap(go.dataset.go);return}
  const h=e.target.closest('.head');if(h)h.setAttribute('aria-expanded',h.getAttribute('aria-expanded')!=='true');
});
