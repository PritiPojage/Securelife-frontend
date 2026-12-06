import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import samplePlans from "../data/samplePlans";
import PlanCard, { money } from "../Components/PlanCard";

const types = ["All", "Health", "Life", "Car", "Home", "Travel"];
const emptyForm = { name: "", type: "Health", premium: "", coverAmount: "", image: "", description: "" };

// Props: isAuthenticated and isAdmin come from App.jsx
function Plans({ isAuthenticated, isAdmin }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingSample, setUsingSample] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showSummary, setShowSummary] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadPlans();
  }, []);

  async function loadPlans() {
    try {
      const response = await api.get("/plans");
      setPlans(Array.isArray(response.data) ? response.data : []);
      setUsingSample(false);
    } catch {
      // if Server is not running: show sample plans so the page is never empty
      setPlans(samplePlans);
      setUsingSample(true);
    } finally {
      setLoading(false);
    }
  }

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      ...form,
      premium: Number(form.premium),
      coverAmount: Number(form.coverAmount),
    };

    try {
      if (editingId) {
        await api.put(`/plans/${editingId}`, payload);
        setSuccess("Plan updated successfully.");
      } else {
        await api.post("/plans", payload);
        setSuccess("Plan added successfully.");
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadPlans();
    } catch (err) { 
      setError(err.response?.data?.message || err.message || "Could not save the plan.");
    }
  }

  function handleEdit(plan) {
    setEditingId(plan.id ?? plan._id);
    setForm({
      name: plan.name || "",
      type: plan.type || "Health",
      premium: plan.premium ?? "",
      coverAmount: plan.coverAmount ?? "",
      image: plan.image || "",
      description: plan.description || "",
    });
    setShowForm(true);
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(plan) {
    if (!window.confirm(`Delete "${plan.name}"?`)) return;
    setError("");
    setSuccess("");
    try {
      await api.delete(`/plans/${plan.id ?? plan._id}`);
      setSuccess("Plan deleted.");
      await loadPlans();
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not delete the plan.");
    }
  }

  // Search + category filter
  const shownPlans = plans.filter((plan) => {
    const matchesType = filter === "All" || plan.type === filter;
    const text = `${plan.name} ${plan.description}`.toLowerCase();
    return matchesType && text.includes(search.toLowerCase());
  });

  // Summary numbers
  const total = plans.length;
  const average = total ? Math.round(plans.reduce((sum, p) => sum + Number(p.premium || 0), 0) / total) : 0;
  const cheapest = total ? plans.reduce((a, b) => (Number(a.premium) <= Number(b.premium) ? a : b)) : null;
  const biggest = total ? plans.reduce((a, b) => (Number(a.coverAmount) >= Number(b.coverAmount) ? a : b)) : null;

  return (
    <main className="destinations-page">
      <section className="destinations-banner plans-banner">
        <div className="destination-banner-content">
          <h1>Our insurance plans</h1>
          <p>Choose a plan that fits your family and your budget.</p>
        </div>
      </section>

      <section className="destination-tools">
        <button className="tool-toggle" onClick={() => setShowSummary(!showSummary)}>
          {showSummary ? "Hide summary" : "Show summary"}
        </button>
        {isAdmin && (
          <button
            className="tool-toggle"
            onClick={() => {
              setShowForm(!showForm);
              setEditingId(null);
              setForm(emptyForm);
            }}
          >
            {showForm ? "Close form" : "Add new plan"}
          </button>
        )}

        {showSummary && (
          <div className="destination-summary">
            <h3>Plan summary</h3>
            <div className="summary-grid">
              <p>Total plans: <strong>{total}</strong></p>
              <p>Average premium: <strong>{money(average)} / month</strong></p>
              <p>Cheapest plan: <strong>{cheapest ? `${cheapest.name} (${money(cheapest.premium)})` : "-"}</strong></p>
              <p>Highest cover: <strong>{biggest ? `${biggest.name} (${money(biggest.coverAmount)})` : "-"}</strong></p>
            </div>
          </div>
        )}

        {isAdmin && showForm && (
          <div className="add-destination">
            <h3>{editingId ? "Edit plan" : "Add a new plan"}</h3>
            <form onSubmit={handleSubmit}>
              <input name="name" placeholder="Plan name" value={form.name} onChange={updateField} required />
              <select name="type" value={form.type} onChange={updateField}>
                {types.filter((t) => t !== "All").map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <input name="premium" type="number" min="1" placeholder="Monthly premium (₹)" value={form.premium} onChange={updateField} required />
              <input name="coverAmount" type="number" min="1" placeholder="Cover amount (₹)" value={form.coverAmount} onChange={updateField} required />
              <input name="image" placeholder="Image link (optional)" value={form.image} onChange={updateField} />
              <input name="description" placeholder="Short description" value={form.description} onChange={updateField} required />
              <button type="submit">{editingId ? "Save changes" : "Add plan"}</button>
            </form>
          </div>
        )}
      </section>

      {success && <p className="success-message">{success}</p>}
      {error && <p className="error-message">{error}</p>}
      {usingSample && (
        <p className="error-message">
          {!isAuthenticated ? (
            <>Please <Link to="/auth">login or register</Link> to get this plan.</>
          ) : (
            "You are viewing sample plans because the server is unavailable."
          )}
         </p>
      )}

      <section className="destination-list-section">
        <h2 className="destination-heading">Find your plan</h2>
        <p className="destination-subheading">Search by name, or pick a category.</p>

        <div className="destination-search">
          <input
            type="text"
            placeholder="Search plans..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filters">
          {types.map((name) => (
            <button
              key={name}
              className={filter === name ? "filter active-filter" : "filter"}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="destination-grid">
          {loading && <p className="loading-message">Loading plans...</p>}
          {!loading && shownPlans.length === 0 && (
            <p className="empty-message">No plans found. Try another search.</p>
          )}
          {shownPlans.map((plan) => (
            <PlanCard
              key={plan.id ?? plan._id}
              plan={plan}
              isAuthenticated={isAuthenticated}
              isAdmin={isAdmin}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Plans;
