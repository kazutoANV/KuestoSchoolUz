"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export function LoginForm(){
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const router=useRouter();
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError("");try{const supabase=createClient();const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;router.push("/dashboard");router.refresh();}catch{setError("Kirish amalga oshmadi. Email va parolingizni tekshiring.");}finally{setBusy(false);}}
 return <form onSubmit={submit}><div className="field"><label htmlFor="email">Email manzilingiz</label><input id="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/></div><div className="field"><label htmlFor="password">Parol</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••"/></div>{error&&<div className="error-box" role="alert">{error}</div>}<button className="btn btn-primary" disabled={busy}>{busy?"Kirilmoqda...":"Kirish"}</button></form>
}
