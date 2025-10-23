import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
} from "chart.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip);

export default function Dashboard({ user, onLogout }) {
  const [entries, setEntries] = useState([]);
  const [text, setText] = useState("");

  // Load user's previous entries
  useEffect(() => {
    if (!user) return;
    const loadEntries = async () => {
      try {
        const q = query(collection(db, "entries"), where("uid", "==", user.uid));
        const snapshot = await getDocs(q);
        const loaded = snapshot.docs.map((doc) => doc.data());
        setEntries(loaded);
      } catch (error) {
        console.error("Error loading entries:", error);
      }
    };
    loadEntries();
  }, [user]);

  // Save new entry
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || !user) return;

    const score = Math.floor(Math.random() * 10) + 1;
    const newEntry = {
      text,
      score,
      date: new Date().toLocaleDateString(),
      uid: user.uid,
    };

    try {
      await addDoc(collection(db, "entries"), newEntry);
      setEntries((prev) => [...prev, newEntry]);
      setText("");
    } catch (error) {
      console.error("Error saving entry:", error);
    }
  };

  const chartData = {
    labels: entries.map((e) => e.date),
    datasets: [
      {
        label: "Mood Score",
        data: entries.map((e) => e.score),
        borderColor: "white",
        backgroundColor: "rgba(255,255,255,0.5)",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="dashboard-card">
      <h1>Aura Journal</h1>
      <p>Welcome, {user?.email || "Guest"} 🌤️</p>
      <button onClick={onLogout}>Logout</button>

      <form className="journal-form" onSubmit={handleSubmit}>
        <textarea
          rows="4"
          placeholder="How are you feeling today?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add Journal Entry</button>
      </form>

      {entries.length > 0 && (
        <div className="chart-container">
          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}
