const nodes=document.querySelectorAll('[data-download-count]');
if(nodes.length){
 const lang=document.documentElement.lang.split('-')[0];
 const unavailable={pt:'Contagem indisponível',en:'Count unavailable',es:'Conteo no disponible'};
 const number=new Intl.NumberFormat(document.documentElement.lang);
 let totals;
 function paint(el){
  const count=totals?.[el.dataset.downloadCount];
  const single=lang==='es'?'descarga':'download';
  el.textContent=Number.isSafeInteger(count)?'↓ '+number.format(count)+' '+single+(count===1?'':'s'):unavailable[lang]||unavailable.en;
 }
 const observer=new MutationObserver(changes=>changes.forEach(({target})=>paint(target)));
 for(const node of nodes)observer.observe(node,{attributeFilter:['data-download-count']});
 fetch('/api/downloads',{credentials:'omit'}).then(r=>r.ok?r.json():null).catch(()=>null)
  .then(data=>{totals=data;
   nodes.forEach(paint);
   if(data)for(const link of document.querySelectorAll('[data-pack-file]')){
    if(Number.isSafeInteger(data[link.dataset.packFile]))link.href='/api/downloads?file='+link.dataset.packFile;
   }
  });
}
