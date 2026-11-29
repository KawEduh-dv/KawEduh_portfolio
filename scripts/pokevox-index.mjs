// Read literal catalogue records without executing pack scripts.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const [bp,rp,output]=process.argv.slice(2);
const {parse}=require(process.env.POKEVOX_ACORN||'acorn');
const read=(...p)=>readFileSync(join(...p),'utf8').replace(/^\uFEFF/,'');
const json=(...p)=>JSON.parse(read(...p));
function literal(node){
 if(node.type==='Literal')return node.value;
 if(node.type==='ArrayExpression')return node.elements.map(literal);
 if(node.type==='ObjectExpression')return Object.fromEntries(node.properties.map(p=>{
  if(p.type!=='Property'||p.computed||p.kind!=='init')throw new TypeError(p.type);
  return [p.key.name??p.key.value,literal(p.value)];
 }));
 if(node.type==='UnaryExpression'&&node.operator==='-')return -literal(node.argument);
 throw new TypeError('Expected literal, received '+node.type);
}
const language=(name)=>{
 try{return Object.fromEntries(read(rp,'texts',name+'.lang').split(/\r?\n/).filter(line=>line.includes('=')&&!line.startsWith('#')).map(line=>[line.slice(0,line.indexOf('=')),line.slice(line.indexOf('=')+1)]));}
 catch{return {};}
};
const langs=['pt_BR','en_US','es_ES'].map(language);
const sounds=json(rp,'sounds','sound_definitions.json').sound_definitions;
const entities=join(rp,'entity','namespace','gen_1','pokemons');
const clients=new Map(readdirSync(entities).filter(f=>f.endsWith('.json')).map(f=>{
 const d=json(entities,f)['minecraft:client_entity'].description;
 return [d.identifier.replace('bulbassaur','bulbasaur'),d];
}));
const records=join(bp,'scripts','namespace','data','pokemon','gen_01','pokemons');
const result=[];
for(const f of readdirSync(records).filter(f=>f.endsWith('.js'))){
 const tree=parse(read(records,f),{ecmaVersion:'latest',sourceType:'module'});
 const declaration=tree.body.find(x=>x.type==='ExportNamedDeclaration'&&x.declaration?.type==='VariableDeclaration');
 if(!declaration)continue;
 const data=literal(declaration.declaration.declarations[0].init);
 const client=clients.get(data.id);
 if(!client)continue;
 const slug=data.id.split(':')[1];
 const soundId='namespace.pokemon.'+slug;
 const variants=slug==='ditto'?[
  {key:'normal',texture:client.textures.ditto_normal,geometry:client.geometry.ditto},
  {key:'shiny',texture:client.textures.ditto_shiny,geometry:client.geometry.ditto},
  ...(data.disguise?.candidates||[]).flatMap(form=>['normal','shiny','transform_failed_normal','transform_failed_shiny'].map(state=>({key:form+'-'+state.replaceAll('_','-'),texture:client.textures[form+'_'+state],geometry:client.geometry[form]}))).filter(v=>v.geometry&&v.texture),
 ]:[
  ['normal','default','default'],['shiny','shiny','default'],['female','female','female'],['female-shiny','female_shiny','female'],
  ['ditto','ditto','ditto'],['ditto-shiny','ditto_shiny','ditto'],
 ].flatMap(([key,tex,geo])=>client.textures?.[tex]&&client.geometry?.[geo]?[{key,texture:client.textures[tex],geometry:client.geometry[geo]}]:[]);
 const animations=Object.entries(client.animations||{}).filter(([key,id])=>/^[\w-]+$/.test(key)&&id.startsWith('animation.')).map(([key,id])=>({key,id}));
 result.push({slug,dex:data.pokedex,name:data.name,descriptions:langs.map(l=>l[data.descriptionKey]||''),types:data.types,stats:data.baseStats,height:data.height,weight:data.weight,
  abilities:data.abilities,catchRate:data.catchRate,spawn:data.spawn,moves:data.moves,evolution:data.evolution,forms:data.disguise?.candidates||[],
  cry:sounds?.[soundId]?.sounds?.length?soundId:null,
  icons:['n/'+slug+'.png',slug+'.png'].map(f=>'textures/namespace/icons/pokemons/'+f), variants,animations});
}
result.sort((a,b)=>Number(a.dex)-Number(b.dex));
if(result.length!==clients.size)throw new Error('Every client species must have catalogue data: '+result.length+'/'+clients.size);
const clips=new Map();
for(const spec of [...result].sort((a,b)=>Number(a.slug==='ditto')-Number(b.slug==='ditto'))){
 for(const clip of spec.animations){
  const original=clips.get(clip.id);
  if(original){clip.media=original;continue;}
  clip.media=spec.slug+'/'+clip.key;
  clips.set(clip.id,clip.media);
 }
}
writeFileSync(output,JSON.stringify(result,null,2)+'\n');
