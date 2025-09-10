// App.js
import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [habits, setHabits] = useState([]);
  const [input, setInput] = useState("");

  // Load habits from localStorage
  useEffect(() => {
    const storedHabits = JSON.parse(localStorage.getItem("habits")) || [];
    setHabits(storedHabits);
  }, []);

  // Save habits to localStorage whenever habits change
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // Add habit
  const addHabit = () => {
    if (input.trim() !== "") {
      setHabits([...habits, { text: input, completed: false }]);
      setInput("");
    }
  };

  // Handle Enter key for quick add
  const handleKeyPress = (e) => {
    if (e.key === "Enter") addHabit();
  };

  // Toggle habit completion
  const toggleHabit = (index) => {
    const newHabits = [...habits];
    newHabits[index] = { ...newHabits[index], completed: !newHabits[index].completed };
    setHabits(newHabits);
  };

  // Remove habit
  const removeHabit = (index) => {
    setHabits(habits.filter((_, i) => i !== index));
  };

  // Progress calculation
  const completedCount = habits.filter((h) => h.completed).length;
  const progress = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  // Motivational message based on progress
  const getMotivationMessage = () => {
    if (progress === 0) return "Yeahh!!Be consistenttt";
    if (progress < 50) return "You got thissss!!!";
    if (progress < 100) return "Dont give up nowww!!";
    return "Great job today!";
  };

  return (
    <div className="main">
      <div className="content-box">
        <h1>Habit Tracker</h1>

        {/* Add Habit */}
        <div className="form">
          <input
            type="text"
            value={input}
            placeholder="Add a new habit..."
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress} // Quick add on Enter
          />
          <button onClick={addHabit}>Add</button>
        </div>

        {/* Progress Bar */}
        <div className="progress-container">
          <div
            className="progress-bar"
            style={{
              width: `${progress}%`,
              background: progress > 0 ? "#27ae60" : "rgba(255,255,255,0.5)",
            }}
          ></div>
        </div>
        <p className="progress-text">{progress}% Completed</p>

        {/* Motivational Message */}
        <p style={{ fontStyle: "italic", color: "#1e1d1dff", marginTop: "5px" }}>
          {getMotivationMessage()}
        </p>

        {/* Habit List */}
        <ul>
          {habits.map((habit, index) => (
            <li key={index}>
              <div>
                <input
                  type="checkbox"
                  checked={habit.completed}
                  onChange={() => toggleHabit(index)}
                />
                <span>{habit.text}</span>
              </div>
              <button onClick={() => removeHabit(index)}>✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
