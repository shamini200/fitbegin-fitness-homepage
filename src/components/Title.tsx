export default function Title({text,subtitle,eyebrow}:{text:string;subtitle?:string;eyebrow?:string}){
 return <div className="section-title">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h2>{text}</h2>{subtitle&&<p>{subtitle}</p>}</div>
}
