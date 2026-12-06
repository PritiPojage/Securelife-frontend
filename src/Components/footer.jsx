import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h2>🛡️ SafeNest</h2>
          <p>Simple insurance for everyday families. Clear plans, honest advice and fast claims.</p>
        </div>

        <div className="footer-links">
          <h3>Quick links</h3>
          <Link to="/plans">Plans</Link>
          <Link to="/about">About us</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Need help?</h3>
          <p>📞 1800-000-0000</p>
          <p>✉️ help@safenest.example</p>
          <p>Mon to Sat, 9 AM to 7 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 SafeNest Insurance</span>
        <span>Student project: all plans and numbers are examples.</span>
      </div>
    </footer>
  );
}

export default Footer;
