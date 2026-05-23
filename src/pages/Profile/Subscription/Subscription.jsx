import MainLayout from "../../../layouts/MainLayout";
import { useNavigate } from "react-router-dom";

import "./Subscription.css";

function Subscription() {
  const navigate = useNavigate();

  const plans = [
    {
      id: 1,

      name: "Basic Plan",

      price: "$19",

      billing: "/month",

      description: "Perfect for beginners exploring elite fashion talent.",

      features: [
        "Access to 20 models",
        "Basic search filters",
        "Save favorite models",
        "Standard support",
      ],

      button: "Get Basic",

      popular: false,
    },

    {
      id: 2,

      name: "Elite Plan",

      price: "$59",

      billing: "/month",

      description: "Best for agencies and growing fashion brands.",

      features: [
        "Unlimited model access",
        "Advanced filtering",
        "Direct messaging",
        "Priority support",
        "Exclusive contracts",
      ],

      button: "Go Elite",

      popular: true,
    },

    {
      id: 3,

      name: "Premium Plan",

      price: "$149",

      billing: "/month",

      description: "Luxury-level access for premium partnerships.",

      features: [
        "Everything in Elite",
        "Private booking manager",
        "Premium analytics",
        "VIP model access",
        "24/7 luxury support",
      ],

      button: "Join Premium",

      popular: false,
    },
  ];

  return (
    <MainLayout>
      <div className="subscription-page">
        <div className="subscription-header">
          <p>PREMIUM MEMBERSHIP</p>

          <h1>Choose Your Plan</h1>

          <span>
            Unlock exclusive fashion marketplace features and elite model
            access.
          </span>
        </div>

        <div className="plans-grid">
          {plans.map((plan) => (
            <div
              className={`plan-card ${plan.popular ? "popular" : ""}`}
              key={plan.id}
            >
              {plan.popular && (
                <div className="popular-badge">MOST POPULAR</div>
              )}

              <h2>{plan.name}</h2>

              <div className="price-box">
                <h1>{plan.price}</h1>

                <span>{plan.billing}</span>
              </div>

              <p className="plan-description">{plan.description}</p>

              <div className="features-list">
                {plan.features.map((feature, index) => (
                  <div className="feature-item" key={index}>
                    ✓ {feature}
                  </div>
                ))}
              </div>

              <button onClick={() => navigate(`/payment?plan=${encodeURIComponent(plan.name)}`)}>
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}

export default Subscription;
