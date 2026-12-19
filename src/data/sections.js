// Colours, chip labels, section headings and zoom boxes (SBP: afternoon box per plan).
export const C={am:'#e6007e',md:'#7b1fd9',pm:'#ff6d00',ink:'#191714'};
export const SOFT={am:'var(--amS)',md:'var(--mdS)',pm:'var(--pmS)',fb:'var(--pmS)'};
export const SEC=[['all','Whole day',null],['am','Morning','am'],['md','Late morning','md'],['pm','Afternoon','pm'],['fb','Fallbacks','pm']];
export const GN={am:['Morning','Emerald'],md:['Late morning','Harmony & Symphony'],pm1:['Afternoon','Whistler'],pm2:['Afternoon','Blackcomb'],fb2:['Fallbacks','If a lift is closed']};
export const GN0={pm1:['Plan 1 afternoon','Whistler only'],pm2:['Plan 2 afternoon','Blackcomb'],fb2:['Plan 2 fallbacks','If a lift is closed']};
export const SB={am:[800,220,1250,830],md:[700,70,1300,380],pm:[220,150,800,830],fb:[30,250,560,560]};
export const SBP={1:[760,60,1260,830],2:[220,150,800,830]};
export const col=x=>C[x==='fb'?'pm':x];
export const pinCol=x=>x.id==='L'||x.id==='E'||x.id==='EW'?C.ink:col(x.s);
// Label shown on a stop's pin (plan 1 reuses 4, 5, E).
export const dn=x=>x.d||x.id;
