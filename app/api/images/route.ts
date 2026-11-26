import { env } from 'cloudflare:workers';
import { getChatGPTUser } from '../../chatgpt-auth';
const bucket = () => (env as unknown as {BUCKET:R2Bucket}).BUCKET;
export async function POST(req:Request){
 const user=await getChatGPTUser();const owner=await (env as unknown as {SECRET_ADMIN_EMAIL:{get:()=>Promise<string>}}).SECRET_ADMIN_EMAIL.get();
 if(!user||!owner||user.email.toLowerCase()!==owner.toLowerCase()||req.headers.get('origin')!==new URL(req.url).origin) return Response.json({error:'Қолжетімділік жоқ'},{status:403});
 try {const form=await req.formData();const file=form.get('image');if(!(file instanceof File)||file.size>3*1024*1024||file.size===0)return Response.json({error:'Сурет 3 МБ-тан аспауы керек.'},{status:400});const bytes=new Uint8Array(await file.arrayBuffer());let type='';if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)type='image/jpeg';else if(bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47)type='image/png';else if(bytes[0]===0x52&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[3]===0x46&&bytes[8]===0x57&&bytes[9]===0x45&&bytes[10]===0x42&&bytes[11]===0x50)type='image/webp';if(!type)return Response.json({error:'JPG, PNG немесе WebP суретін таңдаңыз.'},{status:400});const key=crypto.randomUUID();await bucket().put(key,bytes,{httpMetadata:{contentType:type}});return Response.json({url:'/api/images/'+key});}catch{return Response.json({error:'Суретті жүктеу мүмкін болмады.'},{status:500});}
}
