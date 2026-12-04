import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import "./Members.css";

function Members() {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMembers() {
      try {
        const data = await apiRequest("/members");
        setMembers(data.members || []);
      } catch (err) {
        setError(err.message || "Could not load members.");
      } finally {
        setLoading(false);
      }
    }

    fetchMembers();
  }, []);

  const filteredMembers = members.filter((member) =>
    `${member.full_name} ${member.email} ${member.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="members-page">
      <div className="members-header">
        <div>
          <p className="members-eyebrow">CHURCH DIRECTORY</p>
          <h1>Members</h1>
          <p>Manage and view registered church members.</p>
        </div>

        <div className="members-total">
          <span>Total Members</span>
          <strong>{members.length}</strong>
        </div>
      </div>

      <div className="members-toolbar">
        <input
          type="search"
          placeholder="Search members by name, email or phone..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="members-table-container">
        <table className="members-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Joined</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="members-empty">
                  Loading members...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="5" className="members-empty">
                  {error}
                </td>
              </tr>
            ) : filteredMembers.length > 0 ? (
              filteredMembers.map((member) => (
                <tr key={member.id}>
                  <td>{member.full_name}</td>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                  <td>
                    {new Date(member.joined_at).toLocaleDateString()}
                  </td>
                  <td>{member.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="members-empty">
                  {search
                    ? "No members match your search."
                    : "No registered members yet. Approved membership applications will appear here."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Members;