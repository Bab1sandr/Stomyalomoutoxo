import {role} from "@/lib/server";
export async function POST(req:Request){if(await role()!=="admin")return Response.json({error:"Forbidden"},{status:403});
const{size}=await req.json();if(!Number.isInteger(size)||size<=0||size>30e9)return Response.json({error:"Invalid file size"},{status:400});
const r=await fetch(`https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/stream?direct_user=true`,{method:"POST",headers:{Authorization:`Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,"Tus-Resumable":"1.0.0","Upload-Length":String(size),"Upload-Metadata":`requiresignedurls,maxDurationSeconds ${btoa("14400")}`}});
const url=r.headers.get("location"),uid=r.headers.get("stream-media-id");
return url&&uid?Response.json({url,uid}):Response.json({error:"Cloudflare refused the upload. Check your token and storage."},{status:502})}
