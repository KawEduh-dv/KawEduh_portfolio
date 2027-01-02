export function onRequestGet({request}){
 const country=request.cf?.country;
 const privacySignal=request.headers.get('Sec-GPC')==='1'||request.headers.get('DNT')==='1';
 const available=typeof country==='string'&&/^[A-Z]{2}$/.test(country)&&
  !['BR','XX','T1'].includes(country)&&!privacySignal;
 return Response.json({available},{
  headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'},
 });
}
