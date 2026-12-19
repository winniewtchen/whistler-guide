// Map tab: the SVG drawn over the trail map (routes, arrowheads, stop pills).
import {$,mk} from '../utils/dom.js';
import {st} from '../state.js';
import {C,col,pinCol,dn} from '../data/sections.js';
import {R} from '../data/routes.js';
import {S} from '../data/stops.js';

export const ov=$('ov');
ov.textContent='';
const defs=mk('defs',{},ov);
for(const k of ['am','md','pm']){const m=mk('marker',{id:'ar-'+k,viewBox:'0 0 10 10',refX:'5',refY:'5',markerWidth:'2.4',markerHeight:'2.4',orient:'auto'},defs);mk('path',{d:'M1 1L9 5L1 9z',fill:'#fff'},m);mk('path',{d:'M2.6 3L7 5L2.6 7z',fill:C[k]},m)}
const els=[];
for(const r of R){
  const g=mk('g',{'data-s':r.s,'data-pl':r.pl||0},ov);
  const pts=r.p.map(q=>q.join(',')).join(' ');
  const sh=mk('polyline',{points:pts,fill:'none',stroke:'#000','stroke-opacity':'.22','stroke-linecap':'round','stroke-linejoin':'round'},g);
  const c=mk('polyline',{points:pts,fill:'none',stroke:'#fff','stroke-linecap':'round','stroke-linejoin':'round'},g);
  const l=mk('polyline',{points:pts,fill:'none',stroke:col(r.s),'stroke-linecap':'round','stroke-linejoin':'round'},g);
  if(r.k!=='lift')l.setAttribute('marker-mid','url(#ar-'+(r.s==='fb'?'pm':r.s)+')');
  els.push({sh,c,l,k:r.k});
}
// Stop markers. Click handlers are attached in selection.js.
export const mks=S.map(x=>{
  const g=mk('g',{class:'mk','data-s':x.s,'data-id':x.id,'data-pl':x.pl||0},ov);
  const pw=Math.round(x.lb.length*7.1)+34,p=mk('g',{class:'pill'},g);
  mk('rect',{x:x.sd>0?0:-pw,y:-13,width:pw,height:26,rx:13,fill:pinCol(x),stroke:'#fff','stroke-width':'2'},p);
  const pt=mk('text',{x:x.sd>0?22:-22},p);pt.style.textAnchor=x.sd>0?'start':'end';pt.textContent=x.lb;
  mk('circle',{class:'b',r:'15'},g);mk('circle',{r:'12.5',fill:pinCol(x)},g);
  const t=mk('text',{},g);t.textContent=dn(x);if(dn(x).length>1)t.style.fontSize='11px';
  return {g,x};
});

// Keeps line widths and markers a constant size on screen at zoom level s.
export function restyle(s){
  const k=1/s;
  for(const e of els){
    const w=(e.k==='lift'?5:7)*k;
    e.l.setAttribute('stroke-width',w);e.c.setAttribute('stroke-width',w+(e.k==='lift'?3:4)*k);e.sh.setAttribute('stroke-width',w+9*k);
    const d=e.k==='lift'?[.1*k,10*k]:e.k==='fall'?[13*k,8*k]:null;
    for(const p of [e.l,e.c,e.sh])d?p.setAttribute('stroke-dasharray',d.join(' ')):p.removeAttribute('stroke-dasharray');
    e.sh.style.display=e.k==='lift'?'none':'';
  }
  const m=Math.min(1.25,Math.max(.8,k*.9));
  for(const o of mks)o.g.setAttribute('transform',`translate(${o.x.at[0]} ${o.x.at[1]}) scale(${k*m*(o.x.id===st.sel?1.25:1)})`);
}
