// Colours, chip labels, section headings and per-section zoom boxes.
export const C={am:'#e6007e',md:'#7b1fd9',pm:'#ff6d00',ink:'#191714'};
export const SOFT={am:'var(--amS)',md:'var(--mdS)',pm:'var(--pmS)',fb:'var(--pmS)'};
export const SEC=[['all','Whole day',null],['am','Morning','am'],['md','Late morning','md'],['pm','Afternoon','pm'],['fb','Fallbacks','pm']];
export const GN={am:['Morning','Emerald'],md:['Late morning','Harmony & Symphony'],pm:['Afternoon','Blackcomb'],fb:['Fallbacks','If a lift is closed']};
export const SB={am:[800,220,1250,830],md:[700,70,1300,380],pm:[220,150,800,830],fb:[30,250,560,560]};
export const col=x=>C[x==='fb'?'pm':x];
export const pinCol=x=>x.id==='L'||x.id==='E'?C.ink:col(x.s);
