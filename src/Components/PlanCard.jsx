import { Link } from "react-router-dom";

const icons = { Health: "🏥", Life: "👨‍👩‍👧", Car: "🚗", Home: "🏠", Travel: "✈️" };

export function money(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

// Props:
//   plan            -> one plan object
//   compact         -> true on the Home page (smaller card, no admin buttons)
//   isAuthenticated -> decides if the button says "Get this plan" or "Login to buy"
//   isAdmin         -> shows Edit / Delete buttons
//   onEdit/onDelete -> functions from the Plans page
function PlanCard({ plan, compact, isAuthenticated, isAdmin, onEdit, onDelete }) {
  const tone = String(plan.type || "").toLowerCase();

  return (
    <div className="card destination-card plan-card">
      {plan.image ? (
        <img src={plan.image} alt={plan.name} />
      ) : (
        <div className={`plan-visual tone-${tone}`}>{icons[plan.type] || "🛡️"}</div>
      )}

      <div className="card-content">
        <span className={`plan-tag tone-${tone}`}>{plan.type}</span>
        <h3>{plan.name}</h3>
        <p>{plan.description}</p>
        <p>Cover up to <strong>{money(plan.coverAmount)}</strong></p>

        <div className="price-row">
          <strong>{money(plan.premium)} / month</strong>
          {!compact && (
            <Link
              className="text-link"
              to={isAuthenticated ? `/contact?plan=${encodeURIComponent(plan.name)}` : "/login"}
            >
              {isAuthenticated ? "Get this plan" : "Login to buy"}
            </Link>
          )}
        </div>

        {isAdmin && !compact && (
          <div className="destination-card-actions">
            <button className="destination-action" onClick={() => onEdit(plan)}>Edit</button>
            <button className="destination-action destination-delete" onClick={() => onDelete(plan)}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PlanCard;
