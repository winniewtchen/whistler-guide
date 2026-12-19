// Map tab: pan, pinch, wheel and button zoom for the trail map stage (1728 x 850).
import {$} from '../utils/dom.js';
import {restyle} from './overlay.js';

const box=$('box'),stage=$('stage');
let s=1,tx=0,ty=0,minS=.2;

const vw=()=>box.clientWidth,vh=()=>box.clientHeight;
function clamp(){
  const w=1728*s,h=850*s;
  tx=w<=vw()?(vw()-w)/2:Math.min(0,Math.max(vw()-w,tx));
  ty=h<=vh()?(vh()-h)/2:Math.min(0,Math.max(vh()-h,ty));
}
let raf=0;
export function apply(anim){
  stage.classList.toggle('anim',!!anim);
  clamp();stage.style.transform=`translate(${tx}px,${ty}px) scale(${s})`;
  cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>restyle(s));
}
export function zoomAt(f,cx,cy,anim){const ns=Math.min(5,Math.max(minS,s*f));tx=cx-(cx-tx)*ns/s;ty=cy-(cy-ty)*ns/s;s=ns;apply(anim)}
export function fitBox(b,anim){
  const pad=36,bw=b[2]-b[0],bh=b[3]-b[1];
  s=Math.min(5,Math.max(minS,Math.min((vw()-pad)/bw,(vh()-pad)/bh)));
  tx=vw()/2-(b[0]+bw/2)*s;ty=vh()/2-(b[1]+bh/2)*s;apply(anim);
}
export function setMin(){if(vw()&&vh())minS=Math.max(vw()/1728,vh()/850)}
export function fitAll(){s=minS;apply(true)}

const P=new Map();let last=null,tapT=0,moved=false;
box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;box.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});last=null;moved=false;stage.classList.remove('anim')});
box.addEventListener('pointermove',e=>{
  if(!P.has(e.pointerId))return;
  const r=box.getBoundingClientRect();P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const v=[...P.values()];
  const cur=v.length>1?{x:(v[0].x+v[1].x)/2-r.left,y:(v[0].y+v[1].y)/2-r.top,d:Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y)}:{x:v[0].x-r.left,y:v[0].y-r.top,d:0};
  if(last&&last.n===v.length){
    tx+=cur.x-last.x;ty+=cur.y-last.y;
    if(Math.abs(cur.x-last.x)+Math.abs(cur.y-last.y)>2)moved=true;
    if(v.length>1&&last.d){const ns=Math.min(5,Math.max(minS,s*cur.d/last.d));tx=cur.x-(cur.x-tx)*ns/s;ty=cur.y-(cur.y-ty)*ns/s;s=ns;moved=true}
    apply();
  }
  last={...cur,n:v.length};
});
const up=e=>{
  P.delete(e.pointerId);last=null;
  if(!moved&&P.size===0&&!e.target.closest('button,.mk')){
    const now=Date.now();
    if(now-tapT<320){const r=box.getBoundingClientRect();zoomAt(2,e.clientX-r.left,e.clientY-r.top,true);tapT=0}else tapT=now;
  }
};
box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
box.addEventListener('wheel',e=>{e.preventDefault();const r=box.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.0015),e.clientX-r.left,e.clientY-r.top)},{passive:false});
$('zin').onclick=()=>zoomAt(1.6,vw()/2,vh()/2,true);
$('zout').onclick=()=>zoomAt(1/1.6,vw()/2,vh()/2,true);
$('zfit').onclick=fitAll;
$('zcol').onclick=()=>{const v=box.classList.toggle('vivid');$('zcol').setAttribute('aria-pressed',v)};
const ro=new ResizeObserver(()=>{if(!$('map').hidden){setMin();apply()}});ro.observe(box);
