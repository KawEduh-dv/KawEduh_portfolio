export async function readSubmission(request) {
 const reader = request.body?.getReader();
 if (!reader) return null;
 const decoder = new TextDecoder();
 let text = '', size = 0;
 while (true) {
  const {value,done} = await reader.read();
  if (done) break;
  size += value.byteLength;
  if (size > 8192) {
   await reader.cancel();
   return null;
  }
  text += decoder.decode(value,{stream:true});
 }
 return JSON.parse(text+decoder.decode());
}

export async function networkKey(secret, ip, bucket) {
 const encoder = new TextEncoder();
 const key = await crypto.subtle.importKey('raw',encoder.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const signature = await crypto.subtle.sign('HMAC',key,encoder.encode(bucket+'|'+ip));
 return Array.from(new Uint8Array(signature),byte=>byte.toString(16).padStart(2,'0')).join('');
}
