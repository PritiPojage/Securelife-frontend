// Small DEMO backend for the SafeNest website.
// Data is kept in memory, so it resets when you restart the server.
import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = process.env.JWT_SECRET || "safenest-demo-secret";
const PORT = process.env.PORT || 5000;

function hashPassword(password, salt = crypto.randomBytes(8).toString("hex")) {
  return salt + ":" + crypto.scryptSync(password, salt, 32).toString("hex");
}
function checkPassword(password, stored) {
  const [salt] = stored.split(":");
  return hashPassword(password, salt) === stored;
}

// One admin account is created for you: admin@safenest.com / admin123
const users = [
  { id: 1, name: "Admin", email: "admin@safenest.com", password: hashPassword("admin123"), role: "admin" },
];

let nextPlanId = 7;
let plans = [
  { id: 1, name: "Health Shield", type: "Health", premium: 650, coverAmount: 500000, image: "", description: "Pays hospital bills when you or your family fall ill. Cashless treatment at network hospitals." },
  { id: 2, name: "Family Life Cover", type: "Life", premium: 500, coverAmount: 10000000, image: "", description: "Gives your family a large lump sum if something happens to you." },
  { id: 3, name: "Car Care", type: "Car", premium: 400, coverAmount: 800000, image: "", description: "Covers accident, theft and damage to your car, with roadside help." },
  { id: 4, name: "Home Safe", type: "Home", premium: 300, coverAmount: 2500000, image: "", description: "Protects your house and belongings from fire, flood and theft." },
  { id: 5, name: "Senior Care", type: "Health", premium: 900, coverAmount: 700000, image: "", description: "Health cover designed for people above 60 years of age." },
  { id: 6, name: "Travel Secure", type: "Travel", premium: 150, coverAmount: 1000000, image: "", description: "Helps with medical trouble, lost bags and cancelled trips." },
];
const enquiries = [];

// ---- helpers ----
function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Please login first." });
  try {
    const data = jwt.verify(token, SECRET);
    if (data.role !== "admin") return res.status(403).json({ message: "Only admins can do this." });
    req.user = data;
    next();
  } catch {
    res.status(401).json({ message: "Your login has expired. Please login again." });
  }
}

// ---- auth ----
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ message: "Name, email and a password of 6+ characters are required." });
  }
  const cleanEmail = email.trim().toLowerCase();
  if (users.some((u) => u.email === cleanEmail)) {
    return res.status(409).json({ message: "This email is already registered." });
  }
  users.push({ id: users.length + 1, name: name.trim(), email: cleanEmail, password: hashPassword(password), role: "user" });
  res.status(201).json({ message: "Registration successful! You can login now." });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === String(email).trim().toLowerCase());
  if (!user || !checkPassword(String(password), user.password)) {
    return res.status(401).json({ message: "Email or password is not correct." });
  }
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, SECRET, { expiresIn: "2h" });
  res.json({ token, role: user.role, user: { name: user.name, email: user.email, role: user.role } });
});

// ---- plans (everyone can read, only admin can change) ----
app.get("/api/plans", (req, res) => res.json(plans));

app.post("/api/plans", requireAdmin, (req, res) => {
  const { name, type, premium, coverAmount, description } = req.body;
  if (!name || !type || !premium || !coverAmount || !description) {
    return res.status(400).json({ message: "Please fill all required fields." });
  }
  const plan = { id: nextPlanId++, name, type, premium, coverAmount, image: req.body.image || "", description };
  plans.push(plan);
  res.status(201).json(plan);
});

app.put("/api/plans/:id", requireAdmin, (req, res) => {
  const index = plans.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Plan not found." });
  plans[index] = { ...plans[index], ...req.body, id: plans[index].id };
  res.json(plans[index]);
});

app.delete("/api/plans/:id", requireAdmin, (req, res) => {
  const before = plans.length;
  plans = plans.filter((p) => p.id !== Number(req.params.id));
  if (plans.length === before) return res.status(404).json({ message: "Plan not found." });
  res.json({ message: "Plan deleted." });
});

// ---- enquiries from the Contact page ----
app.post("/api/enquiries", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "Name, email and message are required." });
  }
  enquiries.push({ ...req.body, receivedAt: new Date().toISOString() });
  console.log("New enquiry from", name, "-", req.body.subject);
  res.status(201).json({ message: "Thank you! An advisor will contact you soon." });
});

app.listen(PORT, () => console.log(`SafeNest server running on http://localhost:${PORT}`));
