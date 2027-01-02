import site from './site.json' with {type:'json'};
import manifest from './releases.json' with {type:'json'};
export {site,manifest};
export const publisherValid=(v)=>/^pub-\d{16}$/.test(v);
const secure=(value)=>{
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&u.port==='';}catch{return false;}
};
export const adsEnabled=(a=site.ads)=>Boolean(a.enabled&&a.approved&&publisherValid(a.publisher)&&a.cmp==='google'&&
 ['home','download'].every(key=>/^\d{10}$/.test(a.slots?.[key]))&&a.slots.home!==a.slots.download);
const validDate=(value)=>/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
const localized=(value)=>Array.isArray(value)&&value.length===3&&value.every(x=>typeof x==='string'&&x.trim());
const packages={
 Windows:{x64:['exe','msi','zip'],ARM64:['exe','msi','zip']},
 Linux:{x64:['deb']},Android:{ARM64:['apk']},macOS:{ARM64:['zip']},Multiple:{multi:['zip']},
};
export function verifiedRelease(r,allowed=manifest.allowedSources||[]){
 if(!r||typeof r!=='object'||!secure(r.url))return false;
 const url=new URL(r.url);
 if(url.search||url.hash||r.revoked===true||!allowed.some(source=>(url.origin+url.pathname).startsWith(source)))return false;
 if(url.hostname==='github.com'&&(!/^\/[^/]+\/[^/]+\/releases\/download\//.test(url.pathname)||url.pathname.toLowerCase().startsWith('/kaweduh-dv/bedrock-ui-studio/')))return false;
 return /^\d+\.\d+\.\d+(?:-[0-9a-z.-]+)?$/i.test(r.version)&&validDate(r.date)&&
 ['stable','beta'].includes(r.channel)&&(r.channel==='beta')===r.version.includes('-')&&Object.hasOwn(packages,r.os)&&Object.hasOwn(packages[r.os],r.arch)&&
 ['installer','portable','bundle'].includes(r.kind)&&['unsigned','signed','beta-signed','ad-hoc','unspecified'].includes(r.signature)&&Number.isSafeInteger(r.bytes)&&r.bytes>0&&
 typeof r.filename==='string'&&/^[\w .-]+\.[a-z]+$/i.test(r.filename)&&packages[r.os][r.arch].includes(r.filename.split('.').at(-1).toLowerCase())&&url.pathname.endsWith('/'+encodeURIComponent(r.filename))&&
 /^[a-f\d]{64}$/i.test(r.sha256)&&localized(r.notes)&&localized(r.requirements);
}
export function publicReleases(now=new Date(),data=manifest){
 const saoPaulo=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(now);
 return data.releases.filter(r=>verifiedRelease(r,data.allowedSources)&&r.date>=data.publicFrom&&saoPaulo>=r.date)
  .sort((a,b)=>Number(a.channel==='beta')-Number(b.channel==='beta')||b.date.localeCompare(a.date)||b.version.localeCompare(a.version,undefined,{numeric:true}));
}