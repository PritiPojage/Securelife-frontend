import { Link, NavLink, useNavigate } from "react-router-dom";

// Props: isAuthenticated (true/false) and onLogout (function from App)
function Navbar({ isAuthenticated, onLogout }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("userRole");
    onLogout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">🛡️ SecureLife</Link>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/plans">Plans</NavLink>
        <NavLink to="/careers">Careers</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {isAuthenticated ? (
          <button className="nav-button" onClick={handleLogout}>Logout</button>
        ) : (
          <NavLink to="/auth" className="nav-cta">Login / Register</NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
