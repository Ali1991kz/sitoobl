import { env } from 'cloudflare:workers';
import { getChatGPTUser } from '../../chatgpt-auth';
import { getDb } from '../../../db';
import { content } from '../../../db/schema';
export const dynamic = 'force-dynamic';
export async function GET(){ try { const rows=await getDb().select().from(content).limit(1); return Response.json(rows.length?JSON.parse(rows[0].data):null,{headers:{'Cache-Control':'no-store'}}); } catch { return Response.json({error:'Деректерді оқу мүмкін болмады'},{status:500}); } }
export async function PUT(req:Request){
 const user=await getChatGPTUser(); const owner=await (env as unknown as {SECRET_ADMIN_EMAIL:{get:()=>Promise<string>}}).SECRET_ADMIN_EMAIL.get();
 if(!user || !owner || user.email.toLowerCase()!==owner.toLowerCase()) return Response.json({error:'Қолжетімділік жоқ'},{status:403});
 if(req.headers.get('origin')!==new URL(req.url).origin) return Response.json({error:'Сұрау қабылданбады'},{status:403});
 try { const data=await req.json() as {stats: unknown,news:unknown};
 if(!Array.isArray(data.stats)||data.stats.length!==6||!data.stats.every(x=>typeof x==='string'&&x.length<=30)||!Array.isArray(data.news)||data.news.length!==4||!data.news.every(x=>x&&typeof x.title==='string'&&x.title.length<=180&&typeof x.date==='string'&&x.date.length<=20&&(x.body===undefined||(typeof x.body==='string'&&x.body.length<=20000))&&(x.image===undefined||(typeof x.image==='string'&&(/^(\/api\/images\/[0-9a-f-]{36})?$/.test(x.image)))))) return Response.json({error:'Деректерді тексеріңіз'},{status:400});
 await getDb().insert(content).values({id:1,data:JSON.stringify(data)}).onConflictDoUpdate({target:content.id,set:{data:JSON.stringify(data)}});return Response.json({ok:true});
 }catch{return Response.json({error:'Сақтау мүмкін болмады'},{status:500});}
}


