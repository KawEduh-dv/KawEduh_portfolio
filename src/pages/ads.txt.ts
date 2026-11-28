import {site,publisherValid} from '../data/config.mjs';
export function GET(){
 const body=publisherValid(site.ads.publisher)?'google.com, '+site.ads.publisher+', DIRECT, f08c47fec0942fa0\n':'# No authorized advertising sellers at this time.\n';
 return new Response(body,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}