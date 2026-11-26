import { requireChatGPTUser } from '../chatgpt-auth';
import { env } from 'cloudflare:workers';
import Admin from './ui';
export const dynamic='force-dynamic';
export default async function AdminPage(){const user=await requireChatGPTUser('/admin');const owner=await (env as unknown as {SECRET_ADMIN_EMAIL:{get:()=>Promise<string>}}).SECRET_ADMIN_EMAIL.get();if(!owner||user.email.toLowerCase()!==owner.toLowerCase()) return <main style={{padding:40}}>Бұл бөлім тек сайт иесіне қолжетімді. <a href="/">Басты бет</a></main>;return <Admin/>;}

