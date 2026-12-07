function About() {
  return (
    <>
      <section className="banner about-banner">
        <h1>About Securelife</h1>
        <p>Insurance without the jargon.</p>
      </section>

      <section className="about-description">
        <div className="left-content">
          <h2>Who we are</h2>
          <p>
            Securelife helps ordinary families understand and buy insurance without stress.
            We explain every plan in simple words, answer your questions patiently and stay
            with you when you need to make a claim.
          </p>
          <h2>What we offer</h2>
          <p>
            Health, life, car, home and travel plans for people of every age, with clear
            prices and no hidden charges.
          </p>
        </div>
        <div className="right-content about-panel">
          <div><strong>10 lakh+</strong><span>Families protected</span></div>
          <div><strong>7 days</strong><span>Average claim time</span></div>
          <div><strong>5,000+</strong><span>Network hospitals</span></div>
          <div><strong>24x7</strong><span>Helpline support</span></div>
        </div>
      </section>

      <section className="about-mission">
        <h3>Our mission</h3>
        <p>Make protection easy, honest and affordable for every family in India.</p>
        <h3>Our promise</h3>
        <p>Clear language, fair prices and a real person to talk to whenever you need help.</p>
      </section>
    </>
  );
}

export default About;
