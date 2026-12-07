import { useState } from "react";

const jobs = [
  { id: 1, title: "Insurance Advisor", team: "Sales", place: "Pune", text: "Help families choose the right plan and explain it in simple words." },
  { id: 2, title: "Claims Executive", team: "Support", place: "Mumbai", text: "Guide customers through claims quickly and kindly." },
  { id: 3, title: "Customer Care Associate", team: "Support", place: "Remote", text: "Answer customer calls and messages with patience." },
  { id: 4, title: "React Developer", team: "Tech", place: "Pune", text: "Build and improve the Securelife website and customer app." },
];

const teams = ["All", "Sales", "Support", "Tech"];

function Careers() {
  const [team, setTeam] = useState("All");
  const shownJobs = team === "All" ? jobs : jobs.filter((job) => job.team === team);

  return (
    <>
      <section className="banner careers-banner">
        <h1>Join our team</h1>
        <p>Help us make insurance simple for everyone.</p>
      </section>

      <section className="page">
        <h2 className="section-heading">Open positions</h2>

        <div className="filters">
          {teams.map((name) => (
            <button
              key={name}
              className={team === name ? "filter active-filter" : "filter"}
              onClick={() => setTeam(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="job-list">
          {shownJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <div>
                <h3>{job.title}</h3>
                <p>{job.team} · {job.place}</p>
                <p>{job.text}</p>
              </div>
              <a
                className="primary-button"
                href={`mailto:careers@securelife.example?subject=Application for ${job.title}`}
              >
                Apply
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Careers;
