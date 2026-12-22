import {NextRequest,NextResponse} from "next/server";
import {neon} from "@neondatabase/serverless";
import {Resend} from "resend";
import {enquirySchema} from "../../../lib/validation";
import {business} from "../../../lib/business";
export const runtime="nodejs";
export async function POST(req:NextRequest){
 const fail=(status:number)=>NextResponse.json({ok:false},{status});
 if(!business.ready||!process.env.DATABASE_URL||!process.env.TURNSTILE_SECRET_KEY||!business.turnstile)return fail(503);
 if(req.headers.get("origin")!==new URL(business.url).origin||!req.headers.get("content-type")?.startsWith("application/json"))return fail(403);
 try{
 const reader=req.body?.getReader();if(!reader)return fail(400);const chunks:Uint8Array[]=[];let size=0;while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();return fail(413)}chunks.push(value)}
 const payload=JSON.parse(Buffer.concat(chunks).toString("utf8"));const p=enquirySchema.safeParse(payload);if(!p.success||p.data.website||!p.data.token)return fail(400);
 const verify=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY,response:p.data.token}),signal:AbortSignal.timeout(8000)});const result=await verify.json();if(!verify.ok||!result.success||result.hostname!==new URL(business.url).hostname)return fail(403);
 const d=p.data;const sql=neon(process.env.DATABASE_URL);
 const inserted=await sql`INSERT INTO enquiries (name,company,email,phone,zip,equipment,issue,consent,business_only,attribution) VALUES (${d.name},${d.company},${d.email},${d.phone},${d.zip},${d.equipment},${d.issue},true,true,${JSON.stringify(d.attribution)}::jsonb) RETURNING id`;
 if(process.env.RESEND_API_KEY&&process.env.LEAD_FROM_EMAIL&&process.env.LEAD_TO_EMAIL){try{const resend=new Resend(process.env.RESEND_API_KEY);const sent=await resend.emails.send({from:process.env.LEAD_FROM_EMAIL,to:process.env.LEAD_TO_EMAIL,subject:"New commercial printer service enquiry",text:`Lead ID: ${inserted[0].id}\nCompany: ${d.company}\nZIP: ${d.zip}\nEquipment: ${d.equipment}\nReview the secure lead database for contact and issue details.`});if(sent.error)console.error("Lead notification failed",inserted[0].id)}catch{console.error("Lead notification failed",inserted[0].id)}}
 return NextResponse.json({ok:true},{status:201});
 }catch{return fail(500)}
}
