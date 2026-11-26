import Link from "next/link";
import { Brand } from "./brand";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
export function SiteHeader() {
  return <header className="site-header"><Brand/><nav className="desktop-nav"><a href="#home">Bosh sahifa</a><a href="#features">Imkoniyatlar</a><a href="#competitions">Musobaqalar</a><a href="#news">Yangiliklar</a><a href="#contact">Aloqa</a></nav><div className="header-actions"><LanguageSwitcher/><ThemeToggle/><Link className="btn btn-quiet" href="/login">Kirish</Link><Link className="btn btn-primary" href="/register">Ro‘yxatdan o‘tish</Link></div></header>;
}
