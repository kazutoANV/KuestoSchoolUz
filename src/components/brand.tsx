import Link from "next/link";
import { GraduationCap } from "lucide-react";
export function Brand({light=false}:{light?:boolean}) {
  return <Link href="/" className={`brand ${light?"brand-light":""}`}><span className="brand-mark"><GraduationCap size={22}/></span><span>Kuesto<span className="brand-accent">School</span></span></Link>;
}
