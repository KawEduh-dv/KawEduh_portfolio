document.documentElement.classList.add('js');

try {
 const theme=localStorage.getItem('kaweduh-theme');
 if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme;
} catch {}

if(document.documentElement.lang==='pt-BR' && (!document.referrer || new URL(document.referrer).origin!==location.origin)){
 let saved;
 try{saved=localStorage.getItem('kaweduh-language');}catch{}
 const supported=new Set(['pt','en','es']);
 const preferred=[...(navigator.languages||[]),navigator.language]
  .filter(Boolean).map(code=>code.toLowerCase().split('-')[0])
  .find(code=>supported.has(code));
 const selected=supported.has(saved)?saved:preferred;
 const alternate=document.querySelector('link[rel=alternate][hreflang="'+selected+'"]');
 if(alternate&&(selected==='en'||selected==='es')){
  const path=new URL(alternate.getAttribute('href')).pathname;
  location.replace(path+location.search+location.hash);
 }
}
