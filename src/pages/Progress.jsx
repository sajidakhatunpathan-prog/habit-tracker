import React from "react";
import { Link } from "react-router-dom";

function Progress({ habits }) {
  const totalHabits = habits.length;
  const totalCompletions = habits.reduce(
    (acc, h) => acc + h.completions.length,
    0
  );

  return (
    <div className="app-container">
      <h1>Progress</h1>

      <div className="nav">
        <Link to="/">Dashboard</Link>
        <Link to="/create">Create</Link>
        <Link to="/progress">Progress</Link>
      </div>

      <h3>Total Habits: {totalHabits}</h3>
      <h3>Total Completions: {totalCompletions}</h3>
    </div>
  );
}

export default Progress;