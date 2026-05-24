import React from "react";

function HabitItem({ habit, markComplete, isCompletedToday, isDueToday }) {
  const today = new Date().toISOString().split("T")[0];

  // 🔥 Calculate streak
  const getStreak = () => {
    let streak = 0;
    let date = new Date();

    while (true) {
      const d = date.toISOString().split("T")[0];

      if (habit.completions.includes(d)) {
        streak++;
        date.setDate(date.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  return (
    <div className="card">
      <h3>{habit.name}</h3>
      <p>{habit.description || "No description"}</p>

      <p>Frequency: {habit.frequency}</p>

      <p>
        Due:{" "}
        {isDueToday(habit) ? (
          <span className="green">Yes</span>
        ) : (
          <span className="red">No</span>
        )}
      </p>

      <p>
        Status:{" "}
        {isCompletedToday(habit) ? (
          <span className="green">Done</span>
        ) : (
          <span className="red">Pending</span>
        )}
      </p>

      <button
        onClick={() => markComplete(habit.id)}
        disabled={isCompletedToday(habit)}
      >
        Mark as Done
      </button>

      <p>Total: {habit.completions.length}</p>
      <p>Streak: {getStreak()}</p>

      <p>
        Last:{" "}
        {habit.completions.length > 0
          ? habit.completions[habit.completions.length - 1]
          : "None"}
      </p>
    </div>
  );
}

export default HabitItem;