import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import MesTontinesPage from './pages/MesTontinesPage';
import CreateTontinePage from './pages/CreateTontinePage';
import JoinTontinePage from './pages/JoinTontinePage';
import PaiementPage from './pages/PaiementPage';
import MessagPage from './pages/MessagPage';
import AssistantYaoPage from './pages/AssistantYaoPage';
import ProfilPage from './pages/ProfilPage';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/mes-tontines"
        element={
          <ProtectedRoute>
            <MesTontinesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/create-tontine"
        element={
          <ProtectedRoute>
            <CreateTontinePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/join-tontine"
        element={
          <ProtectedRoute>
            <JoinTontinePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/paiement"
        element={
          <ProtectedRoute>
            <PaiementPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/messagerie"
        element={
          <ProtectedRoute>
            <MessagPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/assistant-yao"
        element={
          <ProtectedRoute>
            <AssistantYaoPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profil"
        element={
          <ProtectedRoute>
            <ProfilPage />
          </ProtectedRoute>
        }
      />

      {/* Redirect unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
