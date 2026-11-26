import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { headers } from "next/headers";
export async function GET(request:Request){
 const {searchParams,origin}=new URL(request.url);const code=searchParams.get("code");
 if(code){const supabase=await createClient();await supabase.auth.exchangeCodeForSession(code);}
 const h=await headers();const forwarded=h.get("x-forwarded-host");const isLocal=process.env.NODE_ENV==="development";
 if(isLocal)return NextResponse.redirect(`${origin}/dashboard`);
 if(forwarded)return NextResponse.redirect(`https://${forwarded}/dashboard`);
 return NextResponse.redirect(`${origin}/dashboard`);
}
