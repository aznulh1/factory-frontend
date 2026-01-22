import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const role = localStorage.getItem('role');
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <nav className="nav">
      <span>Employee Shift & Production Tracking System</span>

      {/* Semua user */}
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/history">History</Link>

      {/* ADMIN sahaja */}
      {role === 'admin' && (
        <>
          <Link to="/employees">Employees</Link>
          <Link to="/scheduling">Scheduling</Link>
          <Link to="/production">Production</Link>
          <Link to="/performance">Performance</Link>
        </>
      )}

      <button onClick={logout}>Logout</button>
    </nav>
  );
}
