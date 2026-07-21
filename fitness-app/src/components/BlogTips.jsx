// src/components/BlogTips.jsx
import "./BlogTips.css";

import tip1 from "../assets/images/tip1.webp";
import tip2 from "../assets/images/tip2.jpg";
import tip3 from "../assets/images/tip3.jpg";
import tip4 from "../assets/images/tip4.jpg";
import tip5 from "../assets/images/tip5.webp";
import tip6 from "../assets/images/tip6.jpg";

const blogTips = [
  {
    img: tip1,
    title: "Quick Fat-Burning Workouts",
    desc: "Boost your metabolism with these 15-minute daily routines.",
  },
  {
    img: tip2,
    title: "Healthy Meal Prep Ideas",
    desc: "Save time and stay on track with these simple meal prep tips.",
  },
  {
    img: tip3,
    title: "Hydration Tips for Fitness",
    desc: "Learn how proper hydration can improve your workouts.",
  },
  {
    img: tip4,
    title: "Stretching Techniques",
    desc: "Prevent injuries and improve flexibility with proper stretches.",
  },
   {
    img: tip5,
    title: "Mindfulness & Meditation",
    desc: "Reduce stress and improve focus with daily meditation.",
  },
  {
    img: tip6,
    title: "Home Workout Hacks",
    desc: "Maximize your fitness routine without leaving your home.",
  },
];

const BlogTips = () => {
  return (
    <section className="blog-section">
      <div className="blog-header">
        <h2>Fitness Tips & Resources</h2>
        <p>Get expert advice, healthy diet hacks, and workout ideas to boost your fitness journey.</p>
      </div>

      <div className="blog-cards">
        {blogTips.map((tip, i) => (
          <div className="blog-card" key={i}>
            <img src={tip.img} alt={tip.title} />
            <h3>{tip.title}</h3>
            <p>{tip.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogTips;
