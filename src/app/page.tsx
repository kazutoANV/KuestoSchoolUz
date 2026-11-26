import Link from "next/link";
import { ArrowRight, BookOpen, BrainCircuit, ChartNoAxesCombined, GraduationCap, Medal, ShieldCheck, Sparkles, Trophy, Users, ClipboardCheck, LibraryBig } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
const features = [
  {icon:ClipboardCheck,title:"Bilim testlari",desc:"Fan va mavzu bo‘yicha bilimlaringizni tekshiring."},
  {icon:ChartNoAxesCombined,title:"Reyting va yutuqlar",desc:"O‘z rivojlanishingizni kuzating va yutuqlaringizni jamlang."},
  {icon:LibraryBig,title:"Raqamli kutubxona",desc:"Darsliklar, konspektlar va o‘quv materiallari."},
  {icon:BrainCircuit,title:"AI yordamchi",desc:"Mavzularni bosqichma-bosqich tushunishga ko‘mak."},
  {icon:Trophy,title:"Sinf musobaqalari",desc:"Jamoa bilan sog‘lom va adolatli bellashing."},
  {icon:Users,title:"O‘qituvchi paneli",desc:"Test, vazifa va sinf natijalarini boshqaring."}
];
export default function Home() {
 return <main id="home" className="landing-shell">
  <SiteHeader/>
  <section className="hero container">
   <div className="hero-copy">
    <div className="eyebrow"><Sparkles size={15}/> Yangi avlod maktab platformasi</div>
    <h1>Bilim sari yo‘lingiz <span>shu yerdan</span> boshlanadi.</h1>
    <p className="hero-lead">Testlar, darslar, musobaqalar va shaxsiy rivojlanish — barchasi yagona, qulay ta’lim muhitida.</p>
    <div className="hero-actions"><Link href="/register" className="btn btn-primary btn-large">Boshlash <ArrowRight size={18}/></Link><a href="#features" className="btn btn-outline btn-large">Imkoniyatlarni ko‘rish</a></div>
    <div className="hero-stats">
      <div><Users/><strong>10K+</strong><span>O‘quvchilar</span></div><div><GraduationCap/><strong>500+</strong><span>Sinflar</span></div><div><BookOpen/><strong>200+</strong><span>O‘qituvchilar</span></div><div><Medal/><strong>1M+</strong><span>XP yig‘ilgan</span></div>
    </div>
    <p className="stats-note">Ko‘rsatilgan raqamlar dizayn namunasi; real statistika backend ulangach chiqariladi.</p>
   </div>
   <div className="hero-art">
    <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
    <div className="hero-glass-card"><div className="mini-top"><span className="mini-dot"/><span className="mini-dot"/><span className="mini-dot"/> <span>O‘quvchi kabineti</span></div>
      <div className="profile-row"><div className="avatar-placeholder">A</div><div><b>Shaxsiy rivojlanish</b><small>Bugungi natijalaringiz</small></div><span className="level-pill">LV 15</span></div>
      <div className="metric-row"><div><small>Jami XP</small><b>2,850</b></div><div><small>To‘g‘ri javoblar</small><b>92%</b></div></div>
      <div className="progress-label"><span>Keyingi level</span><b>57%</b></div><div className="progress-track"><i/></div>
      <div className="chart-bars">{[32,48,42,68,57,82,72,96].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div>
      <div className="art-footer"><span><ShieldCheck size={15}/> Xavfsiz ta’lim muhiti</span><span><Trophy size={15}/> Yangi maqsadlar</span></div>
    </div>
    <div className="floating-note"><span className="float-icon"><Medal size={18}/></span><span><b>Yangi yutuq!</b><small>Bilim yo‘lida davom eting</small></span></div>
   </div>
  </section>
  <section id="features" className="features-section container"><div className="section-heading"><span className="eyebrow">KUESTOSCHOOL IMKONIYATLARI</span><h2>O‘rganish uchun kerakli <span>barcha imkoniyatlar</span></h2><p>Har bir vosita aniq vazifa va haqiqiy foyda uchun yaratilgan.</p></div>
   <div className="feature-grid">{features.map((f,i)=><article className="feature-card" key={f.title}><div className="feature-icon"><f.icon size={22}/></div><span className="feature-number">0{i+1}</span><h3>{f.title}</h3><p>{f.desc}</p><ArrowRight className="feature-arrow" size={18}/></article>)}</div>
  </section>
  <section id="competitions" className="join-band container"><div><span className="eyebrow">BIRGALIKDA RIVOJLANAMIZ</span><h2>Har bir kichik qadam — katta natijaning boshlanishi.</h2><p>O‘zingizning o‘quv yo‘lingizni bugun boshlang.</p></div><Link href="/register" className="btn btn-primary btn-large">Hisob yaratish <ArrowRight size={18}/></Link></section>
  <footer id="contact" className="site-footer container"><div><span className="footer-brand"><GraduationCap/> KuestoSchool</span><p>Bilim. Rivojlanish. G‘alaba.</p></div><div className="footer-links"><a href="#features">Imkoniyatlar</a><Link href="/login">Kirish</Link><Link href="/register">Ro‘yxatdan o‘tish</Link></div><small>© {new Date().getFullYear()} KuestoSchool. Barcha huquqlar himoyalangan.</small></footer>
 </main>;
}
