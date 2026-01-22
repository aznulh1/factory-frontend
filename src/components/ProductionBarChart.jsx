import { Bar } from 'react-chartjs-2';


export default function ProductionBarChart({ data }) {
const chartData = {
labels: data.map(d => d.line),
datasets: [{
label: 'Units Produced',
data: data.map(d => d.total),
}]
};


return <Bar data={chartData} />;
}