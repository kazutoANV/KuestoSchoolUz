"use client";
import { useEffect, useState } from "react";
import { languages, Language } from "@/lib/i18n";
const names: Record<Language,string> = {uz:"O‘zbek",ru:"Русский",en:"English",kk:"Қазақша",ky:"Кыргызча",tg:"Тоҷикӣ",tr:"Türkçe"};
export function LanguageSwitcher() {
  const [lang,setLang] = useState<Language>("uz");
  useEffect(()=>{ const saved=localStorage.getItem("ks-language") as Language|null; if(saved && languages.includes(saved)) setLang(saved); },[]);
  return <select aria-label="Tilni tanlash" className="select-control" value={lang} onChange={e=>{const v=e.target.value as Language;setLang(v);localStorage.setItem("ks-language",v);window.location.reload();}}>
    {languages.map(l=><option key={l} value={l}>{names[l]}</option>)}
  </select>;
}
