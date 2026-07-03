import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Attendance from './pages/Attendance.jsx';
import Courses from './pages/Courses.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/Login.jsx';
import LoginSelector from './pages/LoginSelector.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import TeacherLogin from './pages/TeacherLogin.jsx';
import Reports from './pages/Reports.jsx';
import Results from './pages/Results.jsx';
import Students from './pages/Students.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginSelector />} />
      <Route path="/login/admin" element={<AdminLogin />} />
      <Route path="/login/teacher" element={<TeacherLogin />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="students" element={<Students />} />
        <Route path="courses" element={<Courses />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="results" element={<Results />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}
