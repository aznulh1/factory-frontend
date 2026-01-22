import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import Scheduling from './pages/Scheduling';
import Production from './pages/Production';
import History from './pages/History';
import Performance from './pages/Performance';
import MainLayout from './components/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import './industrial.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected Routes with MainLayout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/employees"
          element={
            <ProtectedRoute adminOnly>
              <MainLayout adminOnly>
                <Employees />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/scheduling"
          element={
            <ProtectedRoute adminOnly>
              <MainLayout adminOnly>
                <Scheduling />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/production"
          element={
            <ProtectedRoute adminOnly>
              <MainLayout adminOnly>
                <Production />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <MainLayout>
                <History />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        {/* Performance Route */}
        <Route
          path="/performance"
          element={
            <ProtectedRoute adminOnly>
              <MainLayout adminOnly>
                <Performance />
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
