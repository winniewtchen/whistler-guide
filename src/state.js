// App state. The lift open/closed choices and the chosen plan are saved on the phone.
import {S} from './data/stops.js';

export const st={open:{sym:true,'7th':true,cry:true,har:true},tab:'plan',sel:null,exp:null,plan:1};
try{const v=JSON.parse(localStorage.getItem('wb-glades3')||'null');if(v&&v.open)st.open={...st.open,...v.open};if(v&&(v.plan===1||v.plan===2))st.plan=v.plan}catch(e){}
export function save(){try{localStorage.setItem('wb-glades3',JSON.stringify({open:st.open,plan:st.plan}))}catch(e){}}

// Stops, routes and lifts without a plan number belong to both plans.
export const inPlan=x=>!x.pl||x.pl===st.plan;
// The stops in the chosen plan, in order.
export const VS=()=>S.filter(inPlan);

// Whether the map has been framed once since load.
export const ui={fitted:false};
