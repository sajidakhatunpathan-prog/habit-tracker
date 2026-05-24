import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import CreateHabit from "./pages/CreateHabit";
import Progress from "./pages/Progress";

function App() {
  const [habits, setHabits] = useState([]);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const saved = localStorage.getItem("habits");
    if (saved) setHabits(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (habit) => {
    setHabits((prev) => [...prev, habit]);
  };

  const markComplete = (id) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id && !h.completions.includes(today)
          ? { ...h, completions: [...h.completions, today] }
          : h
      )
    );
  };

  const isCompletedToday = (habit) =>
    habit.completions.includes(today);

  const isDueToday = (habit) => {
    const now = new Date();

    if (habit.frequency === "daily") return true;

    if (habit.frequency === "weekly") {
      const todayDay = now.toLocaleString("en-US", {
        weekday: "short",
      });
      return habit.days?.includes(todayDay);
    }

    if (habit.frequency === "custom") {
      const created = new Date(habit.createdAt);
      const diff = Math.floor((now - created) / (1000 * 60 * 60 * 24));
      return diff % habit.interval === 0;
    }

    return false;
  };

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                habits={habits}
                markComplete={markComplete}
                isCompletedToday={isCompletedToday}
                isDueToday={isDueToday}
              />
            }
          />
          <Route path="/create" element={<CreateHabit addHabit={addHabit} />} />
          <Route path="/progress" element={<Progress habits={habits} />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;