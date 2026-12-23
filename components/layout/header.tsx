"use client";
import Link from "next/link";
import {useState} from "react";
import {Menu,X,ArrowUpRight} from "lucide-react";
import {Logo} from "./logo";
import {SITE_CONFIG} from "@/config/site";
const links=[ ["Home","/"],["About","/about"],["Solutions","/solutions"],["Products","/products"],["Capabilities","/capabilities"],["Projects","/projects"],["Contact","/contact"] ];
export function Header(){const [open,setOpen]=useState(false);return <><div className="announcement">{SITE_CONFIG.announcement}</div><header className="site-header"><div className="container nav-wrap"><Logo/><nav className="desktop-nav">{links.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</nav><Link className="button button-orange nav-cta" href="/quote">Get a quote <ArrowUpRight size={16}/></Link><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav">{links.map(([n,h])=><Link key={h} href={h} onClick={()=>setOpen(false)}>{n}</Link>)}<Link className="button button-orange" href="/quote" onClick={()=>setOpen(false)}>Get a quote <ArrowUpRight size={16}/></Link></nav>}</header></>}
