"use client";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
export function ThemeToggle() {
  const {theme,setTheme} = useTheme();
  return <div className="theme-toggle" aria-label="Theme">
    <button aria-label="Light" onClick={()=>setTheme("light")} className={theme==="light"?"active":""}><Sun size={16}/></button>
    <button aria-label="Dark" onClick={()=>setTheme("dark")} className={theme==="dark"?"active":""}><Moon size={16}/></button>
    <button aria-label="System" onClick={()=>setTheme("system")} className={theme==="system"?"active":""}><Monitor size={16}/></button>
  </div>;
}
