import React from "react";
import { Link, useLocation } from "react-router-dom";

function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">HabitPro</h2>

        <Link className={location.pathname === "/" ? "active" : ""} to="/">
          Dashboard
        </Link>

        <Link
          className={location.pathname === "/create" ? "active" : ""}
          to="/create"
        >
          Create Habit
        </Link>

        <Link
          className={location.pathname === "/progress" ? "active" : ""}
          to="/progress"
        >
          Progress
        </Link>
      </div>

      {/* Main Content */}
      <div className="content">{children}</div>
    </div>
  );
}

export default Layout;