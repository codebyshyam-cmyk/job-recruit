import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';
import { AuthContainer } from './components/AuthContainer';
import { AdminDashboard } from './components/AdminDashboard';
import { CandidateDashboard } from './components/CandidateDashboard';
import { EmployerDashboard } from './components/EmployerDashboard';
import { EmployeeDashboard } from './components/EmployeeDashboard';

function DashboardContent() {
  const { currentUser } = useContext(AppContext);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        {!currentUser ? (
          <AuthContainer />
        ) : (
          <>
            {currentUser.role === 'admin' && <AdminDashboard />}
            {currentUser.role === 'candidate' && <CandidateDashboard />}
            {currentUser.role === 'employer' && <EmployerDashboard />}
            {currentUser.role === 'employee' && <EmployeeDashboard />}
          </>
        )}
      </div>
      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  );
}

export default App;
