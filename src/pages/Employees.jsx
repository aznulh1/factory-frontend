import { useEffect, useState } from 'react';
import api from '../services/api';


export default function Employees() {
const [employees, setEmployees] = useState([]);
const [name, setName] = useState('');


const load = () => api.get('/employees').then(res => setEmployees(res.data));


useEffect(() => { load(); }, []);


const add = async () => {
await api.post('/employees', { name });
setName('');
load();
};


const remove = async (id) => {
await api.delete(`/employees/${id}`);
load();
};


return (
<div>
<h2>Employees Management</h2>
<input placeholder="Employee Name" value={name} onChange={e=>setName(e.target.value)} />
<button onClick={add}>Add</button>


<table>
<thead><tr><th>ID</th><th>Name</th><th>Action</th></tr></thead>
<tbody>
{employees.map(e => (
<tr key={e.id}>
<td>{e.id}</td>
<td>{e.name}</td>
<td><button onClick={()=>remove(e.id)}>Delete</button></td>
</tr>
))}
</tbody>
</table>
</div>
);
}