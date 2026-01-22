import { useEffect, useState } from 'react';
import api from '../services/api';


export default function History() {
const [data, setData] = useState([]);


useEffect(() => {
api.get('/production').then(res => setData(res.data));
}, []);


return (
<div>
<h2>Production History</h2>
<table>
<thead>
<tr>
<th>Date</th><th>Line</th><th>Shift</th><th>Units</th>
</tr>
</thead>
<tbody>
{data.map(d => (
<tr key={d.id}>
<td>{d.date}</td>
<td>{d.line}</td>
<td>{d.shift}</td>
<td>{d.actual_units}</td>
</tr>
))}
</tbody>
</table>
</div>
);
}