import { Bar, Pie } from 'react-chartjs-2'
import { Chart as ChartJS, registerables } from 'chart.js'
ChartJS.register(...registerables)

export const BarChart = ({ data }) => {
  const chartData = {
    labels: data.map(item => item.career),
    datasets: [
      {
        label: 'Match Percentage',
        data: data.map(item => item.match),
        backgroundColor: '#1ABC9C',
      },
    ],
  }

  return <Bar data={chartData} />
}

export const PieChart = ({ data }) => {
  const chartData = {
    labels: data.map(item => item.career),
    datasets: [
      {
        data: data.map(item => item.match),
        backgroundColor: ['#2C3E50', '#1ABC9C', '#F1C40F'],
      },
    ],
  }

  return <Pie data={chartData} />
}