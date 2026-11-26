import Link from "next/link";
import { Brand } from "@/components/brand";
import { LoginForm } from "@/components/auth/login-form";
export default function LoginPage(){return <main className="auth-shell"><section className="auth-side"><Brand light/><div><span className="eyebrow">KUESTOSCHOOL</span><h1>Bilim. Rivojlanish. G‘alaba.</h1><p>O‘quv jarayoningizni bir joyda boshqaring, natijalaringizni kuzating va yangi maqsadlar sari intiling.</p></div><small>© KuestoSchool</small></section><section className="auth-panel"><div className="auth-card"><h2>Hisobingizga kiring</h2><p className="auth-subtitle">Platformadan foydalanishni davom ettiring.</p><LoginForm/><p className="auth-foot">Hisobingiz yo‘qmi? <Link href="/register">Ro‘yxatdan o‘ting</Link></p></div></section></main>}
