import {UserRound,Salad,Weight,ShowerHead,LockKeyhole,UsersRound} from "lucide-react";
import Title from "./Title";
const items=[
 [UserRound,"1 - 1 Trainer","Personalized training tailored to your goals, with full attention from a certified expert to maximize results."],
 [Salad,"Nutrition Plan","Get a diet plan that adapts to your lifestyle, food preferences, medical conditions, and fitness targets."],
 [Weight,"Exclusive Instruments","Fully equipped with the latest smart technology to deliver precise, high-quality output and results."],
 [ShowerHead,"Shower Facility","Clean, private, and fully equipped showers with hot water and premium amenities for your comfort."],
 [LockKeyhole,"Personal Locker","Keep your belongings safe and accessible with our secure personal lockers featuring smart lock access."],
 [UsersRound,"Fitness Community","A motivating global fitness community with expert trainers, group workouts, and modern facilities."]
] as const;
export default function Facilities(){return <section className="wrap facilities"><Title text="Top Facilities" eyebrow="WHY CHOOSE US" subtitle="Discover a wide range of premium amenities designed to enhance your workout experience and support your fitness goals perfectly."/><div className="facility-grid">{items.map(([Icon,name,desc],i)=><article className="facility-card" key={name}><span className={"facility-icon tone"+i}><Icon size={22}/></span><h3>{name}</h3><p>{desc}</p></article>)}</div></section>}
