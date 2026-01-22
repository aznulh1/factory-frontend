import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Production() {
  const [lines, setLines] = useState([]);
  const [shifts, setShifts] = useState([]);
  const [form, setForm] = useState({ line: '', shift: '', units: '' });
  const [records, setRecords] = useState([]);

  // Fetch lines and shifts from API on mount
 useEffect(() => {
  const fetchProduction = async () => {
    try {
      const res = await api.get('/production');

      setRecords(
        res.data.map(r => ({
          id: r.id,
          line: r.line,
          shift: r.shift,
          units: r.actual_units,
          date: new Date(r.date).toLocaleDateString()
        }))
      );
    } catch (err) {
      console.error('Failed to load production history', err);
    }
  };

  fetchProduction();

  setLines(['Line A', 'Line B', 'Line C']);
  setShifts(['Morning', 'Afternoon', 'Night']);
}, []);


  const submit = async () => {
    if (!form.line || !form.shift || !form.units) {
      alert('Please fill in all fields');
      return;
    }

    try {
        // Post to API with the line name, shift name, and actual units
        await api.post('/production', {
          line: form.line,     // Send the line name (e.g., "Line A")
          shift: form.shift,   // Send the shift name (e.g., "Morning")
          actual_units: form.units
    });

    // Add to local records for instant display
    setRecords([
      ...records,
      { ...form, date: new Date().toLocaleDateString() }
    ]);

    // Clear form
    setForm({ line: '', shift: '', units: '' });

    alert('Production Recorded');
  } catch (error) {
    console.error('Error submitting production record:', error);
    alert('Failed to record production');
  }
};

  // Calculate Best Shift (based on the highest number of units)
  const bestShift = () => {
    if (records.length === 0) return 'N/A';

    let shiftTotals = records.reduce((acc, record) => {
      acc[record.shift] = (acc[record.shift] || 0) + parseInt(record.units, 10);
      return acc;
    }, {});

    let bestShift = Object.keys(shiftTotals).reduce((best, shift) =>
      shiftTotals[shift] > (shiftTotals[best] || 0) ? shift : best
    );

    return bestShift;
  };

  // Calculate Overall Achievement (based on total units and some expected target)
  const overallAchievement = () => {
    if (records.length === 0) return 0;

    const targetUnits = 1000; // Example target for simplicity
    const totalUnits = records.reduce((acc, record) => acc + parseInt(record.units, 10), 0);
    const achievement = (totalUnits / targetUnits) * 100;

    return Math.min(achievement, 100).toFixed(2); // Cap it at 100%
  };

  return (
    <div>
      <h2>Record Production</h2>

      <div className="card">
        <select
          value={form.line}
          onChange={(e) => setForm({ ...form, line: e.target.value })}
        >
          <option value="">Select Line</option>
          {lines.map((l, i) => (
            <option key={i} value={l}>
              {l}
            </option>
          ))}
        </select>

        <select
          value={form.shift}
          onChange={(e) => setForm({ ...form, shift: e.target.value })}
        >
          <option value="">Select Shift</option>
          {shifts.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Actual Units"
          value={form.units}
          onChange={(e) => setForm({ ...form, units: e.target.value })}
        />

        <button onClick={submit}>Submit</button>
      </div>

      {/* KPI Grid */}
      <div className="grid">
        <div className="card kpi">
          <h4>Best Shift</h4>
          <p>{bestShift()}</p>
        </div>

        <div className="card kpi">
          <h4>Overall Achievement</h4>
          <p>{overallAchievement()}%</p>
        </div>
      </div>

      {/* Production Records Table */}
      {records.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Line</th>
              <th>Shift</th>
              <th>Units</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{r.date}</td>
                <td>{r.line}</td>
                <td>{r.shift}</td>
                <td>{r.units}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
