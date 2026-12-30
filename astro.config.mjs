import {defineConfig} from 'astro/config'
import {submit} from './functions/api/contact.js'
import {appendFile,mkdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
export default defineConfig({
 devToolbar:{enabled:false},
 vite:{plugins:[{
 name:'local-contact',configureServer(server){
 server.middlewares.use('/api/contact',async(req,res)=>{
 try{
 const request=new Request('http://'+req.headers.host+'/api/contact',{method:req.method,headers:req.headers,...(req.method==='POST'?{body:req,duplex:'half'}:{})})
 const result=await submit(request,async data=>{
 const dir=join(tmpdir(),'link-lab-local')
 await mkdir(dir,{recursive:true,mode:0o700})
 await appendFile(join(dir,'messages.jsonl'),JSON.stringify(data)+'\n',{mode:0o600})
 })
 res.writeHead(result.status,{'Content-Type':'application/json'})
 res.end(JSON.stringify({...await result.json(),local:true}))
 }catch{res.writeHead(500);res.end()}
 })
 }
 }]}
})
