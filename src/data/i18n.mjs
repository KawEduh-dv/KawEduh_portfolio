export const locales=['pt-br','en','es'];
export const languageNames=['Português (Brasil)','English','Español'];
export const languageTags=['pt-BR','en','es'];
export const indexOf=(locale)=>locales.indexOf(locale);
export const pick=(locale,values)=>values[indexOf(locale)];
export const tr=(locale)=>(...values)=>pick(locale,values);
export const baseByLang={
 'pt-br':{projects:'projetos',product:'bedrock-ui-manager',download:'download',releases:'releases',docs:'docs',tools:'ferramentas',about:'sobre',services:'servicos',contact:'contato',support:'suporte',privacy:'privacidade',terms:'termos',licenses:'licencas'},
 en:{projects:'projects',product:'bedrock-ui-manager',download:'download',releases:'releases',docs:'docs',tools:'tools',about:'about',services:'services',contact:'contact',support:'support',privacy:'privacy',terms:'terms',licenses:'licenses'},
 es:{projects:'proyectos',product:'bedrock-ui-manager',download:'descarga',releases:'versiones',docs:'docs',tools:'herramientas',about:'sobre',services:'servicios',contact:'contacto',support:'soporte',privacy:'privacidad',terms:'terminos',licenses:'licencias'},
};
export function segments(locale,key,slug=''){
 const m=baseByLang[locale];
 if(key==='home')return '';
 if(key==='pokevox')return 'pokevox';
 if(key==='pokevoxDex')return 'pokevox/pokedex';
 if(key==='pokevoxSpecies')return 'pokevox/pokedex/'+slug;
 if(key==='pokevoxGuides')return 'pokevox/'+(locale==='en'?'guides':'guias');
 if(key==='pokevoxGuide')return segments(locale,'pokevoxGuides')+'/'+slug;
 if(key==='project')return m.projects+'/'+slug;
 if(key==='article')return m.docs+'/'+slug;
 if(key==='release')return m.product+'/'+m.releases+'/'+slug;
 if(key==='download'||key==='releases')return m.product+'/'+m[key];
 return m[key];
}
export function href(locale,key='home',slug=''){
 if(key==='404')return '/404.html';
 const rest=segments(locale,key,slug);
 return (locale==='pt-br'?'':'/'+locale)+(rest?'/'+rest:'')+'/';
}
export const categories={
 addon:['Add-on','Add-on','Complemento'],
 tool:['Ferramenta','Tool','Herramienta'],
 ui:['Interface','Interface','Interfaz'],
 scripting:['Scripting','Scripting','Scripting'],
};