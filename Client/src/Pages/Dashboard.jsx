import { useEffect, useState } from "react";
import "../Css/Dashboard.css";

const API_BASE = "http://localhost:5000";

const Dashboard = () => {
  const [summary, setSummary] = useState({
    contactsCount: 0,
    activeTasksCount: 0,
    recentEmails: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSummary() {
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch(`${API_BASE}/api/dashboard/summary`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (res.ok) {
          const data = await res.json();
          setSummary(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, []);

  const { contactsCount, activeTasksCount, recentEmails } = summary;

  return (
    <main className="dashboard">
      <h2>Welcome Back, Talha Ansari</h2>
      <p>Overview of your contacts, tasks, and recent activity.</p>

      <section className="summary-cards">
        <div className="card">
          <h3>Contacts</h3>
          <p className="card-number">{contactsCount}</p>
          <span className="card-caption">
            Total contacts you have saved.
          </span>
        </div>

        <div className="card">
          <h3>Active Tasks</h3>
          <p className="card-number">{activeTasksCount}</p>
          <span className="card-caption">
            Tasks that are pending or in progress.
          </span>
        </div>

        <div className="card">
          <h3>Recent Activity</h3>
          {loading ? (
            <p className="card-empty">Loading...</p>
          ) : recentEmails.length === 0 ? (
            <p className="card-empty">No recent emails logged yet.</p>
          ) : (
            <ul className="activity-list">
              {recentEmails.map((email) => (
                <li key={email.id}>
                  <strong>{email.subject}</strong>
                  <div>{email.to_email}</div>
                  <small>{new Date(email.sent_at).toLocaleString()}</small>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="actions-section">
        <h3>Main Actions</h3>
        <div className="actions-grid">
          <a className="action-tile contacts-tile" href="/contacts">
            <h4>Manage Contacts</h4>
            <p>
              Add and edit your contacts and their addresses
              (Users Contact &amp; Contact Address tables).
            </p>
          </a>

          <a className="action-tile tasks-tile" href="/tasks">
            <h4>Manage Tasks</h4>
            <p>
              Create and track tasks assigned to specific contacts
              (Users Task table).
            </p>
          </a>
        </div>
      </section>
    </main>
  );
};

export default Dashboard;
