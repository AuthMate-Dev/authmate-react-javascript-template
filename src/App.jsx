import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import LoginPage from './pages/Login';
import SignupPage from './pages/Signup';
import ProfilePage from './pages/Profile';
import ForgotPasswordPage from './pages/ForgotPassword';
import Navigation from './components/Navigation';
import NotFound from './pages/NotFound';

import { tokenStorage, ProtectedRoute } from 'authmate';

function App() {
  function AuthRedirectHandler() {
    const navigate = useNavigate();

    useEffect(() => {
      tokenStorage.configureRedirect({
        redirectTo: '/login',
        onUnauthenticated: (redirectTo) => {
          if (redirectTo) {
            navigate(redirectTo);
          }
        }
      });
    }, [navigate]);

    return null;
  }

  return (
    <Router>
      <AuthRedirectHandler />
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Protected Routes - Wrap multiple routes */}
          <Route path="/*" element={
            <ProtectedRoute fallback={<div>Redirecting...</div>}>
              <Routes>
                <Route path="/profile" element={<ProfilePage />} />
                {/* Add more protected routes here */}

              </Routes>
            </ProtectedRoute>
          } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
