import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">NCC</div>
        <div>
          <h2>New Covenant</h2>
          <span>Administration</span>
        </div>
      </div>

      <div className="sidebar-section-label">MAIN MENU</div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink to="/applications" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>▤</span> Membership Applications
        </NavLink>

        <NavLink
  to="/members"
  className={({ isActive }) =>
    isActive ? "sidebar-link active" : "sidebar-link"
  }
>
  <span>♙</span> Members
</NavLink>

        <NavLink to="/settings" className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span>⚙</span> Settings
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <p>Making Disciples of All Nations</p>
        <button onClick={handleLogout}>↪ Sign out</button>
      </div>
    </aside>
  );
}

export default Sidebar;
