export async function submit(request,save){
 const fail=status=>Response.json({ok:false},{status})
 if(request.method!=='POST')return fail(405)
 if(request.headers.get('origin')!==new URL(request.url).origin)return fail(403)
 if(Number(request.headers.get('content-length'))>16384)return fail(413)
 let form
 try{form=await request.formData()}catch{return fail(400)}
 const [name,email,message,trap]=['name','email','message','website'].map(k=>String(form.get(k)||'').trim())
 if(trap||!name||name.length>80||!message||message.length>3000||email.length>254||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email))return fail(400)
 try{
 await save({name,email,message})
 return Response.json({ok:true})
 }catch{return fail(503)}
}
export function onRequest({request,env}){
 return submit(request,({name,email,message})=>env.DB.prepare(
 'INSERT INTO messages (name,email,message) VALUES (?,?,?)'
 ).bind(name,email,message).run())
}
