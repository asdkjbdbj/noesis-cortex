import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Toaster } from "./components/ui/toaster";

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import MindMapsPage from "./pages/MindMapsPage";
import CreateMindMapPage from "./pages/CreateMindMapPage";
import ViewMindMapPage from "./pages/ViewMindMapPage";
import SummariesPage from "./pages/SummariesPage";
import CreateSummaryPage from "./pages/CreateSummaryPage";
import ViewSummaryPage from "./pages/ViewSummaryPage";

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Public Route wrapper (redirect to dashboard if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    );
  }
  
  return !isAuthenticated ? children : <Navigate to="/dashboard" />;
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
            
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            
            <Route path="/mind-maps" element={<ProtectedRoute><MindMapsPage /></ProtectedRoute>} />
            <Route path="/mind-maps/create" element={<ProtectedRoute><CreateMindMapPage /></ProtectedRoute>} />
            <Route path="/mind-maps/:id" element={<ProtectedRoute><ViewMindMapPage /></ProtectedRoute>} />
            
            <Route path="/summaries" element={<ProtectedRoute><SummariesPage /></ProtectedRoute>} />
            <Route path="/summaries/create" element={<ProtectedRoute><CreateSummaryPage /></ProtectedRoute>} />
            <Route path="/summaries/:id" element={<ProtectedRoute><ViewSummaryPage /></ProtectedRoute>} />
            
            <Route path="/flashcards" element={<ProtectedRoute><div className="min-h-screen bg-[#0a0a1a] text-white flex items-center justify-center">Em breve</div></ProtectedRoute>} />
          </Routes>
          <Toaster />
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
