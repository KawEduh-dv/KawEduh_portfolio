const root = document.querySelector('[data-addon-feedback]');
const cards = document.querySelectorAll('[data-addon-rating]');
const number = new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:1});

function ratingText(rating,labels){
 if(!rating?.count) return labels.empty;
 return number.format(rating.average)+'/5 · '+number.format(rating.count)+' '+(rating.count===1?labels.vote:labels.votes);
}

async function loadCardRatings(){
 try {
  const response=await fetch('/api/addon-feedback?summary=ratings',{credentials:'omit'});
  if(!response.ok) throw new Error();
  const {ratings}=await response.json();
  for(const card of cards){
   const rating=ratings[card.dataset.addonRating];
   card.firstElementChild.hidden=!rating?.count;
   card.lastElementChild.textContent=ratingText(rating,{...card.dataset,empty:card.dataset.emptyLabel});
  }
 } catch {
  for(const card of cards) card.lastElementChild.textContent=card.dataset.error;
 }
}

if(cards.length){
 loadCardRatings();
 window.addEventListener('pageshow',event=>{if(event.persisted) loadCardRatings();});
}

if (root) {
 const labels = JSON.parse(root.dataset.feedbackLabels);
 const endpoint = '/api/addon-feedback?addon='+encodeURIComponent(root.dataset.addonFeedback);
 const form = root.querySelector('[data-feedback-form]');
 const status = root.querySelector('[data-feedback-status]');
 const summary = root.querySelector('[data-feedback-rating]');
 const comments = root.querySelector('[data-feedback-comments]');
 const submit = form.querySelector('button');
 const date = new Intl.DateTimeFormat(document.documentElement.lang,{dateStyle:'medium',timeZone:'UTC'});

 function paragraph(text) {
  const node = document.createElement('p');
  node.textContent = text;
  return node;
 }

 async function refresh() {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error('unavailable');
  const {rating,comments:items} = await response.json();
  summary.textContent = (rating.count?'★ ':'')+ratingText(rating,labels);
  if (rating.own) form.querySelector('[value="'+rating.own+'"]').checked = true;
  const rows = items.map(item=>{
   const card = document.createElement('article');
   card.className='feedback-comment';
   const author = document.createElement('strong');
   author.textContent = item.name;
   const when = document.createElement('time');
   const timestamp = item.date.replace(' ','T')+'Z';
   when.dateTime = timestamp;
   when.textContent = date.format(new Date(timestamp));
   card.append(author,when,paragraph(item.body));
   return card;
  });
  comments.replaceChildren(...(rows.length ? rows : [paragraph(labels.comments)]));
 }

 refresh().then(()=>{form.hidden=false;status.textContent='';}).catch(()=>{status.textContent=labels.unavailable;});
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  const values = new FormData(form);
  const score = values.has('score') ? Number(values.get('score')) : null;
  const name = values.get('name').trim();
  const body = values.get('body').trim();
  if ((!score&&!body) || (body&&name.length<2)) {
   status.textContent=labels.invalid;
   return;
  }
  submit.disabled=true;
  try {
   const response = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({score,name,body})});
   if (!response.ok) {
    status.textContent=response.status===429 ? labels.rate : response.status===400 ? labels.invalid : labels.unavailable;
    return;
   }
   const result=await response.json();
   if(result.pending) form.elements.body.value='';
   status.textContent=[result.rated&&labels.saved,result.pending&&labels.pending].filter(Boolean).join(' ');
   await refresh().catch(()=>{});
  } catch {
   status.textContent=labels.unavailable;
  } finally {
   submit.disabled=false;
  }
 });
}
