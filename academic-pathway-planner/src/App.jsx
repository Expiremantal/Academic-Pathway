// src/App.js
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import CareerExplorer from './pages/CareerExplorer';
import UniversityFinder from './pages/UniversityFinder';
import UniversityDetail from './pages/UniversityDetail';
import Calendar from './pages/Calendar';
import CareerPathways from './pages/pathways/CareerPathways';
import CalculatorPage from './pages/pathways/CalculatorPage';
import FundingPage from './pages/pathways/FundingPage';
import SuccessStories from './pages/pathways/SucessStories';
import GrowthCareersPage from './pages/careers/GrowthCareersPage';
import CareerQuiz from './pages/CareerQuiz';
import MatricRewritePlanner from './pages/MatricRewritePlanner';
import { AuthProvider } from './auth/AuthContext';
import AuthPage from './auth/AuthPage';
import ProtectedRoute from './auth/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="careers"
            element={
              <ProtectedRoute>
                <CareerExplorer />
              </ProtectedRoute>
            }
          />
          <Route
            path="universities"
            element={
              <ProtectedRoute>
                <UniversityFinder />
              </ProtectedRoute>
            }
          />
          <Route
            path="universities/:id"
            element={
              <ProtectedRoute>
                <UniversityDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="calendar"
            element={
              <ProtectedRoute>
                <Calendar />
              </ProtectedRoute>
            }
          />
          <Route
            path="growth-careers"
            element={
              <ProtectedRoute>
                <GrowthCareersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="rewrites"
            element={
              <ProtectedRoute>
                <MatricRewritePlanner />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz"
            element={
              <ProtectedRoute>
                <CareerQuiz />
              </ProtectedRoute>
            }
          />
          <Route path="pathways">
            <Route
              index
              element={
                <ProtectedRoute>
                  <CareerPathways />
                </ProtectedRoute>
              }
            />
            <Route
              path="calculator"
              element={
                <ProtectedRoute>
                  <CalculatorPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="funding"
              element={
                <ProtectedRoute>
                  <FundingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="success"
              element={
                <ProtectedRoute>
                  <SuccessStories />
                </ProtectedRoute>
              }
            />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;