import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import samplePlans from "../data/samplePlans";
import PlanCard from "../Components/PlanCard";

const steps = [
  { id: 1, title: "Pick a plan", text: "Browse our plans and choose what fits your life." },
  { id: 2, title: "Tell us about you", text: "Send a short enquiry. It takes two minutes." },
  { id: 3, title: "Get protected", text: "An advisor calls you and starts your cover." },
];

function Home() {
  const [plans, setPlans] = useState([]);

  // Load plans from the server. If the server is off, show sample plans.
  useEffect(() => {
    api
      .get("/plans")
      .then((res) => setPlans(Array.isArray(res.data) ? res.data : samplePlans))
      .catch(() => setPlans(samplePlans));
  }, []);

  return (
    <>
      <section className="hero-section">
        <div className="hero">
          <div className="hero-copy">
            <p className="hero-eyebrow">Insurance made simple</p>
            <h1>Protect the people you love.</h1>
            <p className="hero-description">
              Health, life, car and home insurance explained in plain words. No confusing terms and no hidden surprises.
            </p>
            <div className="hero-actions">
              <Link className="hero-primary" to="/plans">See our plans</Link>
              <Link className="hero-secondary" to="/register">Create free account</Link>
            </div>
          </div>

          <div className="hero-glance">
            <h2>Your cover at a glance</h2>
            <ul>
              <li>Compare cover options</li>
              <li>Explore health, life, car and home plans</li>
              <li>Get help from an advisor</li>
              <li>Choose what fits your needs</li>
            </ul>
            <p>Protection, made easier.</p>
          </div>
        </div>
        <div className="hero-stats" aria-label="Securelife benefits">
          <div><strong>5</strong><span>cover types</span></div>
          <div><strong>Clear</strong><span>plan details</span></div>
          <div><strong>Simple</strong><span>enquiries</span></div>
          <div><strong>Helpful</strong><span>advisor support</span></div>
        </div>
      </section>

      <section className="home-plans">
        <h2>Popular plans</h2>
        <p className="description">Pick a plan that matches what you need to protect.</p>
        <div className="cards">
          {plans.slice(0, 3).map((plan) => (
            <PlanCard key={plan.id ?? plan._id} plan={plan} compact />
          ))}
        </div>
      </section>

      <section className="steps-section">
        <h2>How it works</h2>
        <div className="cards">
          {steps.map((step) => (
            <div className="card step-card" key={step.id}>
              <span className="step-number">{step.id}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to feel safe?</h2>
        <p>Create a free account and talk to an advisor today.</p>
        <Link to="/register"><button>Create free account</button></Link>
      </section>
    </>
  );
}

export default Home;
