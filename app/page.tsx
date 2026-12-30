import Link from "next/link";import {db} from "@/lib/server";
export default async function Home(){const s=await db();
const[{data:set},{data}]=await Promise.all([s.from("settings").select("*").single(),s.from("episodes").select("*,seasons(number)").eq("published",true).order("air_date",{ascending:false})]);
const eps=data??[];const top=eps.find(e=>e.featured)??eps[0];
const seasons=[...new Set(eps.map(e=>e.seasons.number as number))].sort((a,b)=>a-b);
const card=(e:any)=><Link key={e.id} href={`/episodes/${e.id}`} className="hover:opacity-80">{e.cover_url&&<img src={e.cover_url} alt="" className="aspect-video object-cover w-full"/>}<b className="block mt-2">{e.number}. {e.title}</b><span className="text-sm opacity-60">{e.air_date}</span></Link>;
const grid="grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
return <><section className="min-h-[60vh] flex flex-col justify-end p-6 bg-cover bg-center" style={{backgroundImage:`linear-gradient(transparent,#05070d),url("${set?.hero_url??top?.cover_url??""}")`}}>
<h1>STOMYALOMOUTO&apos;XO!</h1><p className="max-w-xl my-4">{set?.description}</p>
<div>{top?<Link className="btn" href={`/episodes/${top.id}`}>▶ Play {top.title}</Link>:<Link className="btn" href="/login">Sign in to watch</Link>}</div></section>
{top&&<><h2>Latest episodes</h2><div className={grid}>{eps.slice(0,3).map(card)}</div></>}
{seasons.map(n=><section key={n}><h2>Season {n}</h2><div className={grid}>{eps.filter(e=>e.seasons.number===n).sort((a,b)=>a.number-b.number).map(card)}</div></section>)}</>}
