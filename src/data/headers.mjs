import {adsEnabled} from './config.mjs';
export function cloudflareHeaders(){
 const ad=adsEnabled();
 const csp=[
 "default-src 'self'","base-uri 'none'","frame-ancestors 'none'","object-src 'none'","form-action 'self'",
 "script-src 'self'"+(ad?" https://fundingchoicesmessages.google.com https://*.gstatic.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com":""),
 "style-src 'self'"+(ad?" 'unsafe-inline' https://fonts.googleapis.com":""),
 "img-src 'self' data:"+(ad?" https:":""),
 "connect-src 'self'"+(ad?" https://*.gstatic.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.googleadservices.com":""),
 "frame-src https://www.youtube-nocookie.com "+(ad?"https://*.doubleclick.net https://*.googlesyndication.com https://*.gstatic.com https://*.google.com":""),
 "font-src 'self'"+(ad?" https://fonts.gstatic.com":"")
 ].join('; ');
 return ['/*','  X-Content-Type-Options: nosniff','  X-Frame-Options: DENY','  Referrer-Policy: strict-origin-when-cross-origin','  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()','  Content-Security-Policy: '+csp,'/media/skins/*.mcpack','  Content-Type: application/octet-stream','  Content-Disposition: attachment','/admin/*','  Cache-Control: private, no-store','  X-Robots-Tag: noindex, nofollow','/ads.txt','  Content-Type: text/plain; charset=utf-8',''].join('\n');
}