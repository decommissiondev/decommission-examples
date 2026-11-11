"use strict";
// Local inspection only: no network, secrets are never read or printed.
const fs=require('node:fs'),path=require('node:path');
function inspect(root=__dirname){
 const checks=[];
 const add=(name,ok)=>checks.push({name,ok:Boolean(ok)});
 add('Node.js 22 or newer',Number(process.versions.node.split('.')[0])>=22);
 for(const name of ['worker.ts','wrangler.toml','.env.example','tests/worker.test.ts'])add('File: '+name,fs.existsSync(path.join(root,name)));
 let config='';try{config=fs.readFileSync(path.join(root,'wrangler.toml'),'utf8')}catch{}
 const configured=config.match(/^\s*account_id\s*=\s*"([a-f0-9]{32})"\s*$/m)?.[1];
 const supplied=process.env.CLOUDFLARE_ACCOUNT_ID;
 add('Customer account configured',/^[a-f0-9]{32}$/.test(supplied||configured||''));
 add('Account settings consistent',!supplied||!configured||supplied===configured);
 add('Wrangler installed locally',fs.existsSync(path.join(root,'node_modules/wrangler/package.json')));
 return {scope:'Local configuration only; does not verify credentials, remote deployment or live behavior.',checks,passed:checks.every(x=>x.ok)};
}
if(require.main===module){const result=inspect();console.log(JSON.stringify(result,null,2));process.exitCode=result.passed?0:1;}
module.exports={inspect};
