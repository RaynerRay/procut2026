import Link from "next/link";
export function Logo({light=false}:{light?:boolean}){return <Link href="/" aria-label="PROCUT home" className={`logo ${light?"logo-light":""}`}><span className="logo-mark">P</span><span className="logo-word">PRO<span>CUT</span><small>ENGINEERING & FABRICATION</small></span></Link>}
