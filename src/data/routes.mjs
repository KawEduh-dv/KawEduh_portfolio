import {locales,href} from './i18n.mjs';
import projects from './projects.json' with {type:'json'};
import docs from './docs.json' with {type:'json'};
import {publicReleases} from './config.mjs';
import pokevox from './pokevox.json' with {type:'json'};
import {guides as pokevoxGuides} from './pokevox-guides.mjs';
const main=['home','projects','product','download','releases','docs','tools','about','services','contact','support','privacy','terms','licenses','pokevox','pokevoxDex','pokevoxGuides'];
export function allRoutes(){
 return locales.flatMap(locale=>[
 ...main.map(pageKey=>({locale,pageKey})),
 ...projects.map(({slug})=>({locale,pageKey:'project',slug})),
 ...docs.map(({slug})=>({locale,pageKey:'article',slug})),
 ...pokevox.map(({slug})=>({locale,pageKey:'pokevoxSpecies',slug})),
 ...pokevoxGuides.map(({slug})=>({locale,pageKey:'pokevoxGuide',slug})),
 ...[...new Set(publicReleases().map(({version})=>version))].map(slug=>({locale,pageKey:'release',slug})),
 ].map(route=>({...route,path:href(route.locale,route.pageKey,route.slug).slice(1,-1)})));
}