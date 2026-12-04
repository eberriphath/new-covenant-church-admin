import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import "./Applications.css";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function loadApplications() {
    try {
      setError("");
      const data = await apiRequest("/membership");
      setApplications(data.applications || []);
    } catch (err) {
      setError(err.message || "Unable to load applications.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadApplications();
  }, []);

  const filteredApplications = applications.filter((application) => {
    const matchesSearch = [
      application.full_name,
      application.email,
      application.phone,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || application.status === filter;

    return matchesSearch && matchesStatus;
  });

  function openApplication(application) {
    setSelected(application);
    setNotes(application.admin_notes || "");
  }

  async function updateApplication(status) {
    if (!selected) return;

    setSaving(true);
    setError("");

    try {
      const data = await apiRequest(`/membership/${selected.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status,
          admin_notes: notes,
        }),
      });

      setApplications((previous) =>
        previous.map((application) =>
          application.id === selected.id
            ? data.application
            : application
        )
      );

      setSelected(null);
    } catch (err) {
      setError(err.message || "Could not update application.");
    } finally {
      setSaving(false);
    }
  }

  async function saveNotes() {
    if (!selected) return;

    setSaving(true);
    setError("");

    try {
      const data = await apiRequest(`/membership/${selected.id}`, {
        method: "PATCH",
        body: JSON.stringify({ admin_notes: notes }),
      });

      setApplications((previous) =>
        previous.map((application) =>
          application.id === selected.id
            ? data.application
            : application
        )
      );

      setSelected(data.application);
    } catch (err) {
      setError(err.message || "Could not save notes.");
    } finally {
      setSaving(false);
    }
  }

  function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="applications-page">
      <div className="applications-heading">
        <div>
          <p className="applications-eyebrow">CHURCH ADMINISTRATION</p>
          <h1>Membership Applications</h1>
          <p>Review and manage incoming membership requests.</p>
        </div>

        <button className="applications-refresh" onClick={loadApplications}>
          ↻ Refresh
        </button>
      </div>

      {error && <div className="applications-error">{error}</div>}

      <div className="applications-summary">
        <div>
          <span>Total Applications</span>
          <strong>{applications.length}</strong>
        </div>

        <div>
          <span>Pending</span>
          <strong>
            {applications.filter((a) => a.status === "Pending").length}
          </strong>
        </div>

        <div>
          <span>Approved</span>
          <strong>
            {applications.filter((a) => a.status === "Approved").length}
          </strong>
        </div>

        <div>
          <span>Rejected</span>
          <strong>
            {applications.filter((a) => a.status === "Rejected").length}
          </strong>
        </div>
      </div>

      <div className="applications-toolbar">
        <input
          type="search"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All Applications</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="applications-table-container">
        <table className="applications-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Phone</th>
              <th>Date Submitted</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="applications-empty">
                  Loading applications...
                </td>
              </tr>
            ) : filteredApplications.length === 0 ? (
              <tr>
                <td colSpan="5" className="applications-empty">
                  No applications found.
                </td>
              </tr>
            ) : (
              filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td>
                    <strong>{application.full_name}</strong>
                    <small>{application.email}</small>
                  </td>

                  <td>{application.phone}</td>

                  <td>{formatDate(application.created_at)}</td>

                  <td>
                    <span
                      className={`application-status ${application.status.toLowerCase()}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="application-view"
                      onClick={() => openApplication(application)}
                    >
                      View details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div
          className="application-modal-backdrop"
          onClick={() => !saving && setSelected(null)}
        >
          <div
            className="application-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="application-modal-heading">
              <div>
                <span>APPLICATION DETAILS</span>
                <h2>{selected.full_name}</h2>
              </div>

              <button
                className="application-close"
                onClick={() => setSelected(null)}
                disabled={saving}
              >
                ×
              </button>
            </div>

            <div className="application-details">
              <div>
                <span>Email</span>
                <p>{selected.email}</p>
              </div>

              <div>
                <span>Phone</span>
                <p>{selected.phone}</p>
              </div>

              <div>
                <span>Date submitted</span>
                <p>{formatDate(selected.created_at)}</p>
              </div>

              <div>
                <span>Current status</span>
                <p>{selected.status}</p>
              </div>
            </div>

            <div className="application-message">
              <span>Applicant's message</span>
              <p>{selected.message || "No message provided."}</p>
            </div>

            <div className="application-notes">
              <label htmlFor="admin-notes">Administrator notes</label>

              <textarea
                id="admin-notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Add internal notes about this application..."
                rows="4"
              />

              <button
                className="application-save-notes"
                onClick={saveNotes}
                disabled={saving}
              >
                Save notes
              </button>
            </div>

            <div className="application-actions">
              <button
                className="application-reject"
                onClick={() => updateApplication("Rejected")}
                disabled={saving}
              >
                Reject
              </button>

              <button
                className="application-approve"
                onClick={() => updateApplication("Approved")}
                disabled={saving}
              >
                Approve
              </button>
            </div>

            {saving && <p className="application-saving">Saving changes...</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default Applications;
