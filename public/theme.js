document.documentElement.classList.add('js');

try {
 const theme=localStorage.getItem('kaweduh-theme');
 if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme;
} catch {}

if(location.pathname==='/'){
 let saved;
 try{saved=localStorage.getItem('kaweduh-language');}catch{}
 const supported=new Set(['pt','en','es']);
 const preferred=[...(navigator.languages||[]),navigator.language]
  .filter(Boolean).map(code=>code.toLowerCase().split('-')[0])
  .find(code=>supported.has(code));
 const selected=supported.has(saved)?saved:preferred;
 if(selected==='en'||selected==='es')location.replace('/'+selected+'/'+location.search+location.hash);
}
