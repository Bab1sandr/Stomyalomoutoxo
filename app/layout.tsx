import "./globals.css";import Link from "next/link";import {db} from "@/lib/server";
export const dynamic="force-dynamic";
export async function generateMetadata(){const{data}=await(await db()).from("settings").select("logo_url").single();return{title:"STOMYALOMOUTO'XO!",icons:data?.logo_url||undefined}}
export default async function Layout({children}:{children:React.ReactNode}){const{data}=await(await db()).from("settings").select("logo_url").single();
return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=GFS+Didot&family=Manrope:wght@400;700&display=swap"/></head><body>
<nav className="flex justify-between items-center p-4 max-w-6xl mx-auto"><Link href="/">{data?.logo_url?<img src={data.logo_url} alt="STOMYALOMOUTO'XO!" className="h-12 w-auto"/>:<b>STOMYALOMOUTO&apos;XO!</b>}</Link><Link href="/login">Account</Link></nav>
<main className="max-w-6xl mx-auto p-4">{children}</main><footer className="p-8 text-center text-sm opacity-60">STOMYALOMOUTO&apos;XO!</footer></body></html>}
