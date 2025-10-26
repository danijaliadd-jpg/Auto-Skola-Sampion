import { NavLink, Outlet } from "react-router-dom";
import "../styles/superadmin.css";

export default function SuperAdminLayout() {
  return (
    <div className="superadmin-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Auto Škola Šampion</h2>
        <nav>
          <ul>
            <li>
              <NavLink
                to="/superadmin/dashboard"
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
              >
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/superadmin/create-user"
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
              >
                Create User
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/superadmin/manage-tests"
                className={({ isActive }) =>
                  isActive ? "active-link" : "inactive-link"
                }
              >
                Manage Tests
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="superadmin-main">
        <header className="topbar">
          <h3>Super Admin Panel</h3>
        </header>

        <div className="superadmin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
