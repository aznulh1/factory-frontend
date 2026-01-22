import { useEffect, useState } from 'react';
import api from '../services/api'; // assuming you have an axios instance

export default function ShiftScheduler() {
  const [employees, setEmployees] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [employee, setEmployee] = useState('');
  const [shift, setShift] = useState('');
  const [line, setLine] = useState('');
  const [date, setDate] = useState('');

  const load = () => {
    api.get('/employees').then(res => setEmployees(res.data));
    api.get('/schedules').then(res => setSchedules(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    await api.post('/schedules', {
      employee_id: employee,
      shift_id: shift,
      line_id: line,
      date
    });
    load();
  };

  const remove = async (id) => {
    await api.delete(`/schedules/${id}`);
    load();
  };

  return (
    <div>
      <h2>Shift Scheduling</h2>

      <select onChange={e => setEmployee(e.target.value)}>
        <option>Select Employee</option>
        {employees.map(e => (
          <option key={e.id} value={e.id}>{e.name}</option>
        ))}
      </select>

      <select onChange={e => setShift(e.target.value)}>
        <option>Select Shift</option>
        <option value="1">Morning</option>
        <option value="2">Afternoon</option>
        <option value="3">Night</option>
      </select>

      <select onChange={e => setLine(e.target.value)}>
        <option>Select Line</option>
        <option value="1">Line A</option>
        <option value="2">Line B</option>
        <option value="3">Line C</option>
      </select>

      <input type="date" onChange={e => setDate(e.target.value)} />
      <button onClick={create}>Assign</button>

      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Shift</th>
            <th>Line</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {schedules.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.shift}</td>
              <td>{s.line}</td>
              <td>{s.date}</td>
              <td>
                <button onClick={() => remove(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
