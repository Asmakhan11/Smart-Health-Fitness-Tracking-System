// src/components/FeatureImages.jsx
import "./Features.css";

import workout from "../assets/images/workout.webp";
import diet from "../assets/images/diet.jpg";
import health from "../assets/images/health.jpg";
import coach from "../assets/images/coach.jpg";
import progress from "../assets/images/progress.avif";

const images = [
  {
    img: workout,
    title: "Workout Plans",
    desc: "Personalized workout routines to reach your fitness goals.",
  },
  {
    img: diet,
    title: "Diet Tracking",
    desc: "Keep track of your meals and calories easily.",
  },
  {
    img: health,
    title: "Health Monitoring",
    desc: "Monitor your vitals and overall wellness.",
  },
  {
    img: coach,
    title: "Coach Support",
    desc: "Get guidance and motivation from professional coaches.",
  },
  {
    img: progress,
    title: "Progress Analytics",
    desc: "Visualize your growth and performance over time.",
  },
];

const Features = () => {
  return (
    <section className="feature-section">
      {/* Section Header */}
      <div className="feature-header">
        <h2>Our Features</h2>
        <p>Explore the tools and services designed to help you achieve your fitness goals.</p>
      </div>

      {/* Feature Images Carousel */}
      <div className="feature-img-strip">
        <div className="feature-img-track">
          {images.map((item, i) => (
            <div className="img-box" key={i}>
              <img src={item.img} alt={item.title} />
              <div className="img-text">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}

          {/* Duplicate for infinite scroll */}
          {images.map((item, i) => (
            <div className="img-box" key={`dup-${i}`}>
              <img src={item.img} alt={item.title} />
              <div className="img-text">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
