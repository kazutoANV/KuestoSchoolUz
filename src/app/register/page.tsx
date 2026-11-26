import Link from "next/link";
import { Brand } from "@/components/brand";
import { RegisterForm } from "@/components/auth/register-form";
export default function RegisterPage(){return <main className="auth-shell"><section className="auth-side"><Brand light/><div><span className="eyebrow">BIRINCHI QADAM</span><h1>O‘z bilim yo‘lingizni boshlang.</h1><p>KuestoSchool hisobingiz orqali testlar, darslar va shaxsiy natijalaringizni bir joyda kuzating.</p></div><small>© KuestoSchool</small></section><section className="auth-panel"><div className="auth-card"><h2>Hisob yarating</h2><p className="auth-subtitle">Ma’lumotlaringizni kiriting.</p><RegisterForm/><p className="auth-foot">Hisobingiz bormi? <Link href="/login">Kirish</Link></p></div></section></main>}
