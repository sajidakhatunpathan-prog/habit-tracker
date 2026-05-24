import React from "react";
import { Link } from "react-router-dom";
import HabitList from "../components/HabitList";

function Dashboard({ habits, markComplete, isCompletedToday, isDueToday }) {
  return (
    <div className="app-container">
      <h1>Dashboard</h1>

      <div className="nav">
        <Link to="/">Dashboard</Link>
        <Link to="/create">Create</Link>
        <Link to="/progress">Progress</Link>
      </div>

      <HabitList
        habits={habits}
        markComplete={markComplete}
        isCompletedToday={isCompletedToday}
        isDueToday={isDueToday}
      />
    </div>
  );
}

export default Dashboard;