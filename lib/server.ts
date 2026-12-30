import {createServerClient} from "@supabase/ssr";
import {cookies} from "next/headers";
export async function db(){const c=await cookies();return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{cookies:{getAll:()=>c.getAll(),setAll:(l:any[])=>{try{l.forEach(x=>c.set(x.name,x.value,x.options))}catch{}}}})}
export async function role(){const s=await db();const{data:{user}}=await s.auth.getUser();if(!user)return null;const{data}=await s.from("profiles").select("role").eq("id",user.id).single();return data?.role as string|undefined}
