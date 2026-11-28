// Validate first, then reflow tokens so large numbers, escaped text and duplicate keys are preserved.
export function formatJson(source){
 if(typeof source!=='string'||source.length>500000)throw new TypeError('Invalid JSON input');
 JSON.parse(source);
 const tokens=source.match(/"(?:\\[\s\S]|[^"\\])*"|[{}\[\]:,]|[^\s{}\[\]:,]+/g);
 let depth=0,text='';
 const indent=()=> '  '.repeat(depth);
 for(let i=0;i<tokens.length;i++){
  const value=tokens[i],next=tokens[i+1],prev=tokens[i-1];
  if(value==='{'||value==='['){
   const empty=(value==='{'&&next==='}')||(value==='['&&next===']');
   text+=value;
   if(!empty){
    if(++depth>120)throw new RangeError('JSON nesting limit');
    text+='\n'+indent();
   }
  }else if(value==='}'||value===']'){
   if((value==='}'&&prev!=='{')||(value===']'&&prev!=='[')){depth--;text+='\n'+indent();}
   text+=value;
  }else if(value===','){text+=',\n'+indent();}
  else if(value===':'){text+=': ';}
  else{text+=value;}
 }
 return text;
}