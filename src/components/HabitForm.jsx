import React, { useState } from "react";

function HabitForm({ addHabit }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("daily");
  const [days, setDays] = useState([]);
  const [interval, setInterval] = useState(1);

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const toggleDay = (day) => {
    setDays((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    addHabit({
      id: Date.now(),
      name,
      description,
      frequency,
      days,
      interval,
      createdAt: new Date().toISOString(),
      completions: [],
    });

    setName("");
    setDescription("");
    setDays([]);
    setInterval(1);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Habit name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="custom">Custom</option>
      </select>

      {frequency === "weekly" && (
        <div className="days">
          {weekDays.map((day) => (
            <label key={day}>
              <input
                type="checkbox"
                checked={days.includes(day)}
                onChange={() => toggleDay(day)}
              />
              {day}
            </label>
          ))}
        </div>
      )}

      {frequency === "custom" && (
        <input
          type="number"
          min="1"
          value={interval}
          onChange={(e) => setInterval(Number(e.target.value))}
        />
      )}

      <button type="submit">Add</button>
    </form>
  );
}

export default HabitForm;