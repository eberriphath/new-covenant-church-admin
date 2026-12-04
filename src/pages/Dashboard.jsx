import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadApplications() {
      try {
        const data = await apiRequest("/membership");
        setApplications(data.applications || data);
      } catch (err) {
        setError(err.message || "Unable to load membership applications.");
      } finally {
        setLoading(false);
      }
    }

    loadApplications();
  }, []);

  const total = applications.length;

  const pending = applications.filter(
    (item) => item.status?.toLowerCase() === "pending"
  ).length;

  const approved = applications.filter(
    (item) => item.status?.toLowerCase() === "approved"
  ).length;

  const rejected = applications.filter(
    (item) => item.status?.toLowerCase() === "rejected"
  ).length;

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <p className="dashboard-eyebrow">CHURCH ADMINISTRATION</p>
          <h1>Dashboard</h1>
          <p>Welcome to your church administration overview.</p>
        </div>
      </div>

      {error && <p className="dashboard-error">{error}</p>}

      <div className="dashboard-stats">
        <div className="stat-card">
          <span>Total Applications</span>
          <strong>{loading ? "—" : total}</strong>
        </div>

        <div className="stat-card">
          <span>Pending</span>
          <strong>{loading ? "—" : pending}</strong>
        </div>

        <div className="stat-card">
          <span>Approved</span>
          <strong>{loading ? "—" : approved}</strong>
        </div>

        <div className="stat-card">
          <span>Rejected</span>
          <strong>{loading ? "—" : rejected}</strong>
        </div>
      </div>

      <section className="dashboard-recent">
        <div className="dashboard-section-heading">
          <div>
            <h2>Recent Applications</h2>
            <p>Latest membership submissions</p>
          </div>
        </div>

        {loading ? (
          <p className="dashboard-empty">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="dashboard-empty">No membership applications yet.</p>
        ) : (
          <div className="dashboard-table-wrap">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {applications.slice(0, 5).map((item) => (
                  <tr key={item.id}>
                    <td>{item.full_name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
