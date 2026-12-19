// App state. Only the lift open/closed choices are saved on the phone.
export const st={open:{sym:true,'7th':true,cry:true,har:true},tab:'plan',sel:null,exp:null};
try{const v=JSON.parse(localStorage.getItem('wb-glades3')||'null');if(v&&v.open)st.open={...st.open,...v.open}}catch(e){}
export function save(){try{localStorage.setItem('wb-glades3',JSON.stringify({open:st.open}))}catch(e){}}

// Whether the map has been framed once since load.
export const ui={fitted:false};
