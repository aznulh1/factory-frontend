import { Line } from 'react-chartjs-2';


export default function ProductionLineChart({ data }) {
const chartData = {
labels: data.map(d => d.date),
datasets: [{
label: 'Production Trend',
data: data.map(d => d.total),
fill: false
}]
};


return <Line data={chartData} />;
}