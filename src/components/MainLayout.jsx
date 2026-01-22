import Navbar from './Navbar';
import ProtectedRoute from './ProtectedRoute';

export default function MainLayout({ children, adminOnly = false }) {
  return (
    <ProtectedRoute adminOnly={adminOnly}>
      <Navbar />
      <div className="container">
        {children}
      </div>
    </ProtectedRoute>
  );
}
