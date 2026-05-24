import React from "react";
import HabitItem from "./HabitItem";

function HabitList({ habits, markComplete, isCompletedToday, isDueToday }) {
  return (
    <div>
      {habits.length === 0 ? (
  <p className="empty">No habits yet. Start building your routine 🚀</p>
) : (
  habits.map((habit) => (
    <HabitItem
      key={habit.id}
      habit={habit}
      markComplete={markComplete}
      isCompletedToday={isCompletedToday}
      isDueToday={isDueToday}
    />
  ))
)}
    </div>
  );
}

export default HabitList;