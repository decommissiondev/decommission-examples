// DECOMMISSION n8n HTTP contract candidate. Customer-owned, no runtime licence calls.
export interface Env { WEBHOOK_SECRET:string }
const CONTRACT={"url":"https://registry.npmjs.org/n8n/latest","method":"GET","forwardBody":false,"timeoutMs":30000,"nodeName":"Call service","path":"dc-npm-release-current"} as const;
function equal(a:string,b:string){let diff=a.length^b.length;for(let i=0;i<Math.max(a.length,b.length);i++)diff|=(a.charCodeAt(i)||0)^(b.charCodeAt(i)||0);return diff===0;}
export default {
 async fetch(request:Request,env:Env):Promise<Response>{
  if(new URL(request.url).pathname!=='/')return Response.json({error:'Not found'},{status:404});
  if(request.method!=='POST')return Response.json({error:'POST required'},{status:405});
  if(!env.WEBHOOK_SECRET||!equal(request.headers.get('x-decommission-key')??'',env.WEBHOOK_SECRET))return Response.json({error:'Unauthorized'},{status:401});
  if(!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')??''))return Response.json({error:'JSON required'},{status:415});
  let input:unknown;
  try{
   const reader=request.body?.getReader();if(!reader)throw Error('Missing body');
   const decoder=new TextDecoder('utf-8',{fatal:true});let bytes=0,text='';
   for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>1048576){await reader.cancel();return Response.json({error:'Too large'},{status:413});}text+=decoder.decode(value,{stream:true});}
   text+=decoder.decode();input=JSON.parse(text);
   if(input===null||typeof input!=='object'||Array.isArray(input))throw Error('Object required');
  }catch{return Response.json({error:'JSON object required'},{status:400});}
  try{
   // One request, no implicit retries. No redirects to an unreviewed destination.
   const response=await fetch(CONTRACT.url,{method:CONTRACT.method,redirect:'manual',signal:AbortSignal.timeout(CONTRACT.timeoutMs),headers:CONTRACT.forwardBody?{'content-type':'application/json'}:undefined,body:CONTRACT.forwardBody?JSON.stringify(input):undefined});
   if(!response.ok)throw Error('Upstream failed');
   let data:unknown=await response.json();
   // Explicit JSON mode parses string results again before producing workflow items.
   if(typeof data==='string'){if(data==='')throw Error('Empty response');data=data.trim()===''?{}:JSON.parse(data);}
   // An empty item list cannot satisfy firstEntryJson. Null items normalize to objects.
   if(Array.isArray(data)){if(data.length===0)throw Error('No response item');data=data[0];}
   return Response.json(data??{});
  }catch{return Response.json({error:'Workflow execution failed'},{status:500});}
 }
};
