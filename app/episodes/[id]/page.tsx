import Link from "next/link";import {notFound} from "next/navigation";import {db} from "@/lib/server";
export default async function Episode({params}:{params:Promise<{id:string}>}){const{id}=await params;const s=await db();
const{data:e}=await s.from("episodes").select("*,seasons(number)").eq("id",id).single();if(!e)notFound(); // RLS decides who sees it
const{data:all}=await s.from("episodes").select("id,number,seasons(number)").eq("published",true);
const list=(all??[]).sort((a:any,b:any)=>a.seasons.number-b.seasons.number||a.number-b.number);const i=list.findIndex(x=>x.id===id);
let token="";if(e.video_uid){const r=await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/stream/${e.video_uid}/token`,{method:"POST",headers:{Authorization:`Bearer ${process.env.CLOUDFLARE_API_TOKEN}`},cache:"no-store"});token=(await r.json()).result?.token??""}
return <>{token?<iframe className="w-full aspect-video" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen src={`https://customer-${process.env.CLOUDFLARE_CUSTOMER_CODE}.cloudflarestream.com/${token}/iframe`}/>:<p>The video is not available yet. Try again in a few minutes.</p>}
<h1 className="mt-4">{e.title}</h1><p className="opacity-60">Season {e.seasons.number}, episode {e.number}, {e.air_date}</p><p className="my-4 whitespace-pre-wrap">{e.description}</p>
<div className="flex gap-4">{i>0&&<Link className="btn" href={`/episodes/${list[i-1].id}`}>Previous episode</Link>}{i>=0&&list[i+1]&&<Link className="btn" href={`/episodes/${list[i+1].id}`}>Next episode</Link>}</div></>}
