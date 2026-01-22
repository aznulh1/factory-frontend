import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

/* ================== CHART SETUP ================== */
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

/* ================== STATIC DATA ================== */
const SHIFTS = [
  { name: 'Morning', time: '06:00 - 14:00' },
  { name: 'Evening', time: '14:00 - 22:00' },
  { name: 'Night', time: '22:00 - 06:00' }
];

const LINES = [
  { line: 'Line A', target: 1000, actual: 850, workers: 5 },
  { line: 'Line B', target: 1200, actual: 950, workers: 6 },
  { line: 'Line C', target: 800, actual: 800, workers: 4 }
];

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [currentShift] = useState('Morning');

  const barChartRef = useRef(null);
  const lineChartRef = useRef(null);

  /* ================== FETCH EMPLOYEES ================== */
  useEffect(() => {
    api.get('/employees').then(res => setEmployees(res.data));
  }, []);

  /* ================== CLEANUP CHARTS ================== */
  useEffect(() => {
    const barChartNode = barChartRef.current;
    const lineChartNode = lineChartRef.current;

    return () => {
      barChartNode?.destroy?.();
      lineChartNode?.destroy?.();
    };
  }, []);

  /* ================== CALCULATIONS ================== */
  const totalActual = LINES.reduce((sum, l) => sum + l.actual, 0);
  const totalTarget = LINES.reduce((sum, l) => sum + l.target, 0);
  const achievement = ((totalActual / totalTarget) * 100).toFixed(1);

  /* ================== WORKER STATUS ================== */
  const getStatusClass = (status) =>
    status === 'Present' ? 'present' : 'absent';

  return (
    <div className="dashboard">
      <h2>Shift Dashboard</h2>

      {/* ================== KPI SUMMARY ================== */}
      <div className="grid">
        <div className="card kpi">
          <h4>Total Employees</h4>
          <p>{employees.length}</p>
        </div>

        <div className="card kpi">
          <h4>Current Shift</h4>
          <p>{currentShift}</p>
        </div>

        <div className="card kpi">
          <h4>Total Production</h4>
          <p>{totalActual}</p>
        </div>

        <div className="card kpi">
          <h4>Achievement</h4>
          <p>{achievement}%</p>
        </div>
      </div>

      {/* ================== SHIFT SCHEDULE ================== */}
      <div className="card">
        <h4>Shift Schedule</h4>
        <table>
          <thead>
            <tr>
              <th>Shift</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {SHIFTS.map(shift => (
              <tr key={shift.name}>
                <td>{shift.name}</td>
                <td>{shift.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================== PRODUCTION LINES TABLE ================== */}
      <div className="card">
        <h4>Production Lines</h4>
        <table>
          <thead>
            <tr>
              <th>Line</th>
              <th>Target</th>
              <th>Actual</th>
              <th>Workers</th>
            </tr>
          </thead>
          <tbody>
            {LINES.map(l => (
              <tr key={l.line}>
                <td>{l.line}</td>
                <td>{l.target}</td>
                <td>{l.actual}</td>
                <td>{l.workers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================== WORKER STATUS ================== */}
      <div className="card hover-card">
        <h4>Worker Status</h4>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Shift</th>
              <th>Line</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map(i => {
              const present = Math.random() > 0.2;
              const status = present ? 'Present' : 'Absent';
              return (
                <tr key={i}>
                  <td>Worker {i}</td>
                  <td>{currentShift}</td>
                  <td>Line A</td>
                  <td className={getStatusClass(status)}>{status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ================== PRODUCTION PROGRESS ================== */}
      <div className="card hover-card">
        <h4>Production Progress</h4>
        {LINES.map(l => (
          <div key={l.line} className="progress">
            <span>
              {l.line} ({l.actual}/{l.target})
            </span>
            <div className="bar">
              <div
                className="fill"
                style={{ width: `${(l.actual / l.target) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* ================== SUMMARY ================== */}
      <div className="card">
        Total Production: <b>{totalActual}</b> | Achievement:{' '}
        <b>{achievement}%</b>
      </div>

      {/* ================== CHARTS ================== */}
      <div style={{ maxWidth: '600px', margin: '20px 0' }}>
        <Bar
          ref={barChartRef}
          data={{
            labels: LINES.map(l => l.line),
            datasets: [
              {
                label: 'Employees',
                data: LINES.map(l => l.workers),
                backgroundColor: 'rgba(75,192,192,0.6)'
              }
            ]
          }}
          options={{ responsive: true }}
        />

        <Line
          ref={lineChartRef}
          data={{
            labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            datasets: [
              {
                label: 'Production',
                data: [50, 60, 55, 70, 65],
                borderColor: 'rgba(153,102,255,1)',
                backgroundColor: 'rgba(153,102,255,0.2)',
                tension: 0.4
              }
            ]
          }}
          options={{ responsive: true }}
        />
      </div>
    </div>
  );
}
