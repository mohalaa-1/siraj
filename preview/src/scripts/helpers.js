export const tr=(lang,a,b)=>lang==='ar'?a:b;
export const pick=(lang,obj,key)=>lang==='en'?(obj[key+'En']||obj[key]):obj[key];
export const money=(lang,n)=>Number(n)===0?tr(lang,'مجاني','Free'):new Intl.NumberFormat(lang==='ar'?'ar-EG':'en-US',{style:'currency',currency:'EGP',maximumFractionDigits:0}).format(n);
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
export const go=path=>{window.location.hash='#'+path};
export const routeId=()=>decodeURIComponent(window.location.hash.split('/').pop()||'');
