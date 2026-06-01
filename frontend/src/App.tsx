import React from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import AuthPage from './AuthPage';
import Board from './Board';

const AppInner: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="loading-dots">
          <span /><span /><span />
        </div>
      </div>
    );
  }

  return user ? <Board /> : <AuthPage />;
};

const App: React.FC = () => (
  <AuthProvider>
    <AppInner />
  </AuthProvider>
);

export default App;
