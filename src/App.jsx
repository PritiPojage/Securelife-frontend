import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import api from "./api";
import './App.css'

import Navbar from "./Components/navbar";
import Footer from "./Components/footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Plans from "./pages/plans";
import Careers from "./pages/careers";
import Contact from "./pages/contact";

function AuthScreen({ mode, onLogin }) {
  const navigate = useNavigate();
  const preserveSuccessMessage = useRef(false);
  const [activeMode, setActiveMode] = useState(mode);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRegister = activeMode === "register";

  useEffect(() => {
    setActiveMode(mode);
    if (!preserveSuccessMessage.current) {
      setMessage("");
    } else {
      preserveSuccessMessage.current = false;
    }
  }, [mode]);

  function switchMode(nextMode) {
    setActiveMode(nextMode);
    setMessage("");
    navigate(nextMode === "register" ? "/register" : "/login", { replace: true });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    if (isRegister) {
      payload.name = formData.get("name");
    }

    try {
      const endpoint = isRegister ? "register" : "login";
      const response = await api.post(`/auth/${endpoint}`, payload);

      if (!isRegister) {
        const token = response.data?.token;
        if (!token) {
          throw new Error("Login response did not include a JWT token.");
        }
        localStorage.setItem("jwtToken", token);
        const role = response.data?.role ?? response.data?.user?.role;
        if (typeof role === "string") {
          localStorage.setItem("userRole", role);
        } else {
          localStorage.removeItem("userRole");
        }
        onLogin(role);
        navigate("/");
        return;
      }

      setMessageType("success");
      setMessage(
        response.data?.message ||
          (isRegister ? "Registration successful!" : "Login successful!")
      );
      form.reset();
      if (isRegister) {
        setActiveMode("login");
        preserveSuccessMessage.current = true;
        navigate("/login", { replace: true });
      }
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Unable to complete your request."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <aside className="auth-aside">
          <span className="auth-icon" aria-hidden="true">🛡️</span>
          <h2>Securelife</h2>
          <p>Simple protection for the people and plans that matter most.</p>
        </aside>

        <div className="auth-content">
          <div className="auth-tabs" role="tablist" aria-label="Account options">
            <button
              type="button"
              role="tab"
              aria-selected={!isRegister}
              className={!isRegister ? "active" : ""}
              onClick={() => switchMode("login")}
            >
              Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isRegister}
              className={isRegister ? "active" : ""}
              onClick={() => switchMode("register")}
            >
              Register
            </button>
          </div>

          <div className="auth-heading">
            <h1 id="auth-title">{isRegister ? "Create account" : "Welcome back"}</h1>
            <p>
              {isRegister
                ? "Join Securelife and protect the people you love."
                : "Sign in to continue exploring insurance plans."}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <label>
                Full name
                <input type="text" name="name" placeholder="Enter your full name" required />
              </label>
            )}

            <label>
              Email address
              <input type="email" name="email" placeholder="you@example.com" required />
            </label>

            <label>
              Password
              <input type="password" name="password" placeholder="Enter your password" minLength="6" required />
            </label>

            <button className="auth-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Submitting..."
                : isRegister
                  ? "Create account"
                  : "Login"}
            </button>
          </form>

          {message && (
            <p className={`auth-message auth-message-${messageType}`} role="status">
              {message}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem("jwtToken"))
  );
  const [isAdmin, setIsAdmin] = useState(
    () => localStorage.getItem("userRole")?.toLowerCase() === "admin"
  );

  return (
    <BrowserRouter>
      <Navbar
        isAuthenticated={isAuthenticated}
        onLogout={() => {
          setIsAuthenticated(false);
          setIsAdmin(false);
        }}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/plans"
          element={
            <Plans
              isAuthenticated={isAuthenticated}
              isAdmin={isAdmin}
            />
          }
        />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/login"
          element={
            <AuthScreen
              mode="login"
              onLogin={(role) => {
                setIsAuthenticated(true);
                setIsAdmin(
                  typeof role === "string" && role.toLowerCase() === "admin"
                );
              }}
            />
          }
        />
        <Route path="/register" element={<AuthScreen mode="register" />} />
        <Route
          path="/auth"
          element={
            <AuthScreen
              mode="login"
              onLogin={(role) => {
                setIsAuthenticated(true);
                setIsAdmin(
                  typeof role === "string" && role.toLowerCase() === "admin"
                );
              }}
            />
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
export default App;
