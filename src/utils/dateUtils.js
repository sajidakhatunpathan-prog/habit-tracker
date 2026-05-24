const getToday = () => new Date().toISOString().split("T")[0];

export const isCompletedToday = (habit) => {
  return habit.completions.includes(getToday());
};

export const isDueToday = (habit) => {
  const today = new Date();
  const dayName = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][today.getDay()];

  if (habit.frequency === "daily") return true;

  if (habit.frequency === "weekly") {
    return habit.days.includes(dayName);
  }

  if (habit.frequency === "custom") {
    if (habit.completions.length === 0) return true;

    const last = new Date(habit.completions[habit.completions.length - 1]);
    const diff = (today - last) / (1000 * 60 * 60 * 24);

    return diff >= habit.interval;
  }

  return false;
};

export const calculateStreak = (habit) => {
  let streak = 0;
  const dates = [...habit.completions].sort().reverse();

  let current = new Date();

  for (let d of dates) {
    const date = new Date(d);
    const diff = (current - date) / (1000 * 60 * 60 * 24);

    if (diff <= 1) {
      streak++;
      current = date;
    } else {
      break;
    }
  }

  return streak;
};

export const getLastCompleted = (habit) => {
  if (habit.completions.length === 0) return "Never";
  return habit.completions[habit.completions.length - 1];
};