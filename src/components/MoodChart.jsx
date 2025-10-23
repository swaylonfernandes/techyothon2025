import React from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip);

export default function MoodChart({ entries }) {
  const labels = entries.map((e) => e.date);
  const data = {
    labels,
    datasets: [
      {
        label: "Mood Score",
        data: entries.map((e) => e.score),
        tension: 0.3,
        borderColor: "blue",
      },
    ],
  };
  return <Line data={data} />;
}
