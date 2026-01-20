import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function ChatGraph({ data }) {
  const chartData = {
    labels: data.days,
    datasets: [
      {
        label: "Active Users",
        data: data.activeCounts,
        backgroundColor: "#4f7cff",
      },
      {
        label: "New Users",
        data: data.joinedCounts,
        backgroundColor: "#ff9f43",
      },
    ],
  };

  return <Bar data={chartData} />;
}

export default ChatGraph;
