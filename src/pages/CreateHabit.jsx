import React from "react";
import { Link } from "react-router-dom";
import HabitForm from "../components/HabitForm";

function CreateHabit({ addHabit }) {
  return (
    <div className="app-container">
      <h1>Create Habit</h1>

      <div className="nav">
        <Link to="/">Dashboard</Link>
        <Link to="/create">Create</Link>
        <Link to="/progress">Progress</Link>
      </div>

      <HabitForm addHabit={addHabit} />
    </div>
  );
}

export default CreateHabit;