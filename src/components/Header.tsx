"use client";
import {useState} from "react";
import {Menu,X} from "lucide-react";
export default function Header(){
 const [open,setOpen]=useState(false);
 const links=[["Home","home"],["About","about"],["Blog","blog"],["Services","services"],["Trainers","trainers"]];
 return <header className="sitehead"><nav className="navinner"><a className="brand" href="#home">FITBEGIN</a><button className="menutoggle" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><div className={open?"navlinks open":"navlinks"}>{links.map(([label,id])=><a key={id} href={"#"+id} onClick={()=>setOpen(false)}>{label}</a>)}<a className="call" href="#contact" onClick={()=>setOpen(false)}>BESPOKE CALL</a></div></nav></header>
}
