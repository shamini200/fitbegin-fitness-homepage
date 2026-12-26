import {ArrowUpRight} from "lucide-react";
import Title from "./Title";
const items=[["Personal Training","#d9eea9"],["Assessments","#b8dce6"],["Group Fitness Classes","#d9b8ef"],["Nutrition Coaching","#f7b8bd"]];
export default function Services(){return <section id="services" className="wrap"><Title text="Services" subtitle="Explore our services and take your fitness to the next level."/><div className="service-grid">{items.map(([name,color],i)=><article className="service-card" style={{background:color}} key={name}><img src={`/images/service${i+1}.jpg`} alt={name}/><div><h3>{name}</h3><a href="#contact" aria-label={`Enquire about ${name}`}><ArrowUpRight size={17}/></a></div></article>)}</div></section>}
