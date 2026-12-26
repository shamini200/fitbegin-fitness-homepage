import Title from "./Title";
const reviews=[
 ["Celia Almeda","Corporate Professional","Joining this gym has been the best decision for my health. The trainers are incredibly supportive, and the group classes keep me motivated every day!","#f7b9c1"],
 ["Caleb Hart","Fitness Enthusiast","The strength and conditioning program here has taken my performance to the next level. I’ve gained muscle, endurance, and confidence!","#f8dba9"],
 ["Harper Quinn","Homemaker","I love how clean and safe the facility is. The yoga and Zumba classes are perfect for my routine — fun, energizing, and beginner-friendly.","#aee4cb"]
];
export default function Testimonials(){return <section className="wrap"><Title text="Testimonial" subtitle="See what our customers have to say about their experience working with us."/><div className="review-grid">{reviews.map(([name,role,quote,color],i)=><blockquote className="review-card" style={{background:color}} key={name}><img src={`/images/person${i+1}.jpg`} alt=""/><p>“{quote}”</p><span aria-label="5 out of 5 stars">★★★★★</span><b>{name}</b><small>{role}</small></blockquote>)}</div></section>}
