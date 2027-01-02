export function onRequestGet({request}){
 const country=request.cf?.country;
 const privacySignal=request.headers.get('Sec-GPC')==='1'||request.headers.get('DNT')==='1';
 const available=typeof country==='string'&&/^[A-Z]{2}$/.test(country)&&
  country!=='XX'&&!privacySignal;
 return Response.json({available,requiresLocalConsent:available&&country==='BR'},{
  headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'},
 });
}
