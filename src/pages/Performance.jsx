import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

export default function Performance() {

  // Sample / dummy data (boleh sambung API kemudian)
  const lines = [
    { name: 'Line A', target: 500, actual: 460 },
    { name: 'Line B', target: 650, actual: 620 },
    { name: 'Line C', target: 400, actual: 310 }
  ];

  const shifts = [
    { shift: 'Morning', production: 820 },
    { shift: 'Afternoon', production: 900 },
    { shift: 'Night', production: 670 }
  ];

  // KPI calculations
  const achievementData = lines.map(l => ({
    ...l,
    rate: ((l.actual / l.target) * 100).toFixed(1)
  }));

  const bestShift = shifts.reduce((a, b) =>
    a.production > b.production ? a : b
  );

  const totalActual = lines.reduce((sum, l) => sum + l.actual, 0);
  const totalTarget = lines.reduce((sum, l) => sum + l.target, 0);
  const overallRate = ((totalActual / totalTarget) * 100).toFixed(1);

  return (
    <div className="container">
      <h2>Performance Analysis</h2>

      {/* KPI SUMMARY */}
      <div className="grid">
        <div className="card">
          <h4>Overall Achievement</h4>
          <p>{overallRate}%</p>
        </div>

        <div className="card">
          <h4>Best Performing Shift</h4>
          <p>{bestShift.shift}</p>
          <small>{bestShift.production} units</small>
        </div>
      </div>

      {/* ACHIEVEMENT PER LINE */}
      <div className="card">
        <h4>Achievement Rate per Line</h4>
        <table>
          <thead>
            <tr>
              <th>Line</th>
              <th>Target</th>
              <th>Actual</th>
              <th>Achievement (%)</th>
            </tr>
          </thead>
          <tbody>
            {achievementData.map(l => (
              <tr key={l.name}>
                <td>{l.name}</td>
                <td>{l.target}</td>
                <td>{l.actual}</td>
                <td>{l.rate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CHART */}
      <div className="card">
        <h4>Production Comparison by Line</h4>
        <Bar
          data={{
            labels: lines.map(l => l.name),
            datasets: [
              {
                label: 'Actual Production',
                data: lines.map(l => l.actual)
              },
              {
                label: 'Target Production',
                data: lines.map(l => l.target)
              }
            ]
          }}
        />
      </div>

      {/* INSIGHT */}
      <div className="card">
        <h4>Performance Insight</h4>
        <ul>
          <li>Line B shows the highest consistency and output.</li>
          <li>Night shift requires performance improvement.</li>
          <li>Overall production achieved {overallRate}% of daily target.</li>
        </ul>
      </div>
    </div>
  );
}
