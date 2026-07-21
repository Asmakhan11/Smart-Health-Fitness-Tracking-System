// src/components/Pricing.jsx
import "./Pricing.css";

const plans = [
  {
    name: "Free",
    price: "$0 / month",
    features: [
      "Basic workout plans",
      "Limited diet tracking",
      "Community support",
    ],
    buttonText: "Get Started",
    isPopular: false,
  },
  {
    name: "Premium",
    price: "$19 / month",
    features: [
      "All workout plans",
      "Full diet tracking",
      "Health monitoring",
      "Coach support",
      "Progress analytics",
    ],
    buttonText: "Subscribe Now",
    isPopular: true,
  },
  
];

const Pricing = () => {
  return (
    <section className="pricing-section">
      <h2>Our Plans</h2>
      <div className="pricing-cards">
        {plans.map((plan, i) => (
          <div
  className={`pricing-card ${plan.isPopular ? "popular" : ""}`}
  key={i}
>
  <h3>{plan.name}</h3>

  {/* Add conditional class to price */}
  <p className={`price ${plan.isPopular ? "popular-price" : ""}`}>
    {plan.price}
  </p>

  <ul>
    {plan.features.map((feature, idx) => (
      <li key={idx}>{feature}</li>
    ))}
  </ul>

  <button>{plan.buttonText}</button>
</div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
