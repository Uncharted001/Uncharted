import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Quiz from './components/Quiz';
import Features from './components/Features';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { LoginPage, SignupPage } from './pages/AuthPages';
import DashboardPage from './pages/DashboardPage';
import ExploreCareersPage from './pages/ExploreCareersPage';
import RoadmapPage from './pages/RoadmapPage';
import DashboardQuizPage from './pages/DashboardQuizPage';
import ProfilePage from './pages/ProfilePage';

/* ─── Full-screen loading state while checking cookie session ───────────────── */
function FullscreenLoader() {
  return (
    <div className="min-h-screen bg-background dark:bg-deep-indigo flex items-center justify-center">
      <div className="flex items-center gap-3 text-deep-indigo dark:text-surface-white font-title-md">
        <span className="material-symbols-outlined text-coral-pulse animate-spin text-[28px]">
          progress_activity
        </span>
        <span>Loading UnCharted…</span>
      </div>
    </div>
  );
}

/* ─── Route Guards ─────────────────────────────────────────────────────────── */
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <FullscreenLoader />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function PublicOnlyRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <FullscreenLoader />;
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
}

/* ─── Landing / home page ──────────────────────────────────────────────────── */
function HomePage() {
  const [quizRecommendation, setQuizRecommendation] = useState('');

  const scrollToQuiz = () => {
    const quizSection = document.getElementById('career-quiz');
    if (quizSection) {
      quizSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuizComplete = (recommendation) => {
    setQuizRecommendation(recommendation);
  };

  return (
    <div className="min-h-screen bg-background dark:bg-deep-indigo text-on-surface dark:text-surface-white font-body-md transition-colors duration-300">
      <Header onStartQuiz={scrollToQuiz} />
      <main className="pt-20">
        <Hero onStartQuiz={scrollToQuiz} />
        <Quiz onQuizComplete={handleQuizComplete} />
        <Features />
        <CTA quizRecommendation={quizRecommendation} />
      </main>
      <Footer />
    </div>
  );
}

/* ─── App root ─────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicOnlyRoute>
                <SignupPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/explore"
            element={
              <ProtectedRoute>
                <ExploreCareersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/roadmap"
            element={
              <ProtectedRoute>
                <RoadmapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/quiz"
            element={
              <ProtectedRoute>
                <DashboardQuizPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
