import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import PrivateRoute from '../components/common/PrivateRoute';
import LandingPage from '../pages/LandingPage';
import Auth from '../pages/auth/Auth';
import AdminDashboard from '../pages/dashboard/AdminDashboard';
import Unauthorized from '../pages/Unauthorized';
import Settings from '@/pages/Settings';
import Dashboard from '@/pages/dashboard/Dashboard';
import ConsultManager from '@/pages/consult-manager/consultmanager';
import Onboarding from '@/pages/onboarding/Onboarding';
import Newcm from '@/pages/consult-manager/newcm'; // Adjust the import path as needed
// ...import other pages...

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/auth" element={<Auth />} />
    <Route path="/onboarding" element={<Onboarding />} />
    <Route path="/unauthorized" element={<Unauthorized />} />

    <Route
      path="/admin/*"
      element={
        <ProtectedRoute requiredRole="Admin">
          <PrivateRoute>
            <Routes>
              <Route path='consult-manager' element={<ConsultManager />} />
              <Route path='newcm' element={<Newcm />} />
              <Route path='dashboard' element={<AdminDashboard />} />              
              <Route path='settings' element={<Settings />} />              
            </Routes>
          </PrivateRoute>
        </ProtectedRoute>
      }
    />
    <Route
      path="/staff/*"
      element={
        <ProtectedRoute requiredRole="Staff">
          <PrivateRoute>
            <Routes>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path='consult-manager' element={<ConsultManager />} />
              {/* Add more developer-specific routes here */}
              {/* Example: */}
              {/* <Route path="settings" element={<DeveloperSettings />} /> */}
              {/* <Route path="reports" element={<DeveloperReports />} /> */}
              {/* Add more developer-specific routes here */}
              {/* Example: */}
              {/* <Route path="projects" element={<DeveloperProjects />} /> */}
              {/* <Route path="tasks" element={<DeveloperTasks />} /> */}
              {/* Add more developer pages here */}
              {/* Example: */}
              {/* <Route path="settings" element={<DeveloperSettings />} /> */}
              {/* <Route path="reports" element={<DeveloperReports />} /> */}
            </Routes>
          </PrivateRoute>
        </ProtectedRoute>
      }
    />
  </Routes>
);

export default AppRoutes;