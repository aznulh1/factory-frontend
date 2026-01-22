export default function DashboardCards({ employees, currentShift }) {
return (
<div className="cards">
<div className="card">Current Shift: {currentShift}</div>
<div className="card">Total Employees: {employees}</div>
</div>
);
}